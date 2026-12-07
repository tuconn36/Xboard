<?php

namespace Tests\Feature;

use App\Exceptions\ApiException;
use App\Models\Order;
use App\Models\Payment;
use App\Models\User;
use App\Services\Plugin\PluginManager;
use App\Services\SepayCheckoutSession;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Mockery;
use Plugin\Sepay\Plugin;
use Tests\TestCase;

class SepayCheckoutSessionTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        config()->set('database.connections.sqlite.url', null);
        DB::purge('sqlite');
        config()->set('cache.default', 'array');
        Cache::store('array')->flush();
        $this->withoutMiddleware();

        Schema::create('v2_payment', function (Blueprint $table) {
            $table->increments('id');
            $table->string('payment');
            $table->string('uuid')->nullable();
            $table->text('config');
            $table->boolean('enable');
            $table->integer('created_at');
            $table->integer('updated_at');
        });
        Schema::create('v2_plan', function (Blueprint $table) {
            $table->increments('id');
            $table->string('name');
        });
        Schema::create('v2_order', function (Blueprint $table) {
            $table->increments('id');
            $table->integer('user_id');
            $table->integer('plan_id');
            $table->integer('payment_id');
            $table->string('trade_no');
            $table->integer('total_amount');
            $table->integer('handling_amount')->nullable();
            $table->integer('status');
            $table->integer('created_at');
            $table->integer('updated_at');
        });
        DB::table('v2_payment')->insert([
            'id' => 1, 'payment' => 'Sepay', 'enable' => 1, 'created_at' => time(), 'updated_at' => time(),
            'config' => json_encode(['bank_code' => 'VCB', 'account_number' => '123', 'account_name' => 'ACCOUNT', 'amount_divisor' => 100, 'webhook_secret' => 'secret']),
        ]);
        DB::table('v2_plan')->insert(['id' => 1, 'name' => 'Plan']);
        DB::table('v2_order')->insert([
            'id' => 7, 'user_id' => 1, 'plan_id' => 1, 'payment_id' => 1, 'trade_no' => 'trade',
            'total_amount' => 10000, 'handling_amount' => 500, 'status' => 0, 'created_at' => time(), 'updated_at' => time(),
        ]);
    }

    private function createSession(): string
    {
        return app(SepayCheckoutSession::class)->create(Order::findOrFail(7), Payment::findOrFail(1));
    }

    public function test_session_and_status_expose_only_checkout_data(): void
    {
        $token = $this->createSession();
        $this->assertNotNull(Cache::get('sepay_checkout:' . hash('sha256', $token)));
        $this->assertNull(Cache::get('sepay_checkout:' . $token));
        $response = $this->postJson('/api/v1/guest/payment/session', ['trade_no' => 'trade', 'session' => $token]);
        $response->assertOk()->assertJson(['data' => [
            'trade_no' => 'trade', 'total_amount' => 105, 'status' => 0,
            'plan' => ['name' => 'Plan'], 'bank' => ['bank' => 'VCB', 'account' => '123', 'name' => 'ACCOUNT'],
            'payment_code' => 'ZEN007', 'session_id' => $token,
        ]])->assertJsonMissing(['webhook_secret' => 'secret']);
        $this->assertSame((int) Order::findOrFail(7)->created_at + 1800, $response->json('data.expires_at'));
        $this->assertSame('no-store, private', $response->headers->get('Cache-Control'));
        $this->postJson('/api/v1/guest/payment/session', ['trade_no' => 'other', 'session' => $token])->assertStatus(401);
        $this->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
        DB::table('v2_order')->where('id', 7)->update(['status' => Order::STATUS_COMPLETED]);
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertOk()->assertJson(['data' => ['status' => Order::STATUS_COMPLETED]]);
    }

    public function test_checkout_returns_a_usable_payment_session(): void
    {
        if (!class_exists(Plugin::class, false)) {
            require_once base_path('plugins-core/Sepay/Plugin.php');
        }
        $plugin = new Plugin('sepay');
        $plugin->boot();
        $manager = Mockery::mock(PluginManager::class);
        $manager->shouldReceive('getEnabledPaymentPlugins')->once()->andReturn([$plugin]);
        $this->app->instance(PluginManager::class, $manager);
        $user = new User();
        $user->id = 1;
        $this->actingAs($user);

        $response = $this->postJson('/api/v1/user/order/checkout', ['trade_no' => 'trade', 'method' => 1]);
        $response->assertOk()->assertJson(['type' => 1]);
        $url = $response->json('data');
        $this->assertSame('https://zentunel.id.vn/payment.html', strtok($url, '#'));
        parse_str(parse_url($url, PHP_URL_FRAGMENT), $parameters);
        $this->assertSame('trade', $parameters['trade_no']);
        $this->assertMatchesRegularExpression('/\A[a-f0-9]{64}\z/', $parameters['session']);
        $this->postJson('/api/v1/guest/payment/session', $parameters)
            ->assertOk()->assertJson(['data' => ['trade_no' => 'trade', 'total_amount' => 100]]);
        $this->assertSame(Order::STATUS_PENDING, (int) Order::findOrFail(7)->status);
    }

    public function test_session_expiry_is_based_on_order_creation_not_checkout_time(): void
    {
        $createdAt = time() - 1740;
        DB::table('v2_order')->where('id', 7)->update(['created_at' => $createdAt]);
        $token = $this->createSession();
        $response = $this->postJson('/api/v1/guest/payment/session', ['trade_no' => 'trade', 'session' => $token]);
        $response->assertOk();
        $this->assertSame($createdAt + 1800, $response->json('data.expires_at'));
    }

    public function test_session_with_mismatched_expiry_is_rejected(): void
    {
        $token = $this->createSession();
        $key = 'sepay_checkout:' . hash('sha256', $token);
        $session = Cache::get($key);
        $session['expires_at'] = (int) Order::findOrFail(7)->created_at + 7200;
        Cache::put($key, $session, 60);
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
        $this->assertSame(Order::STATUS_PENDING, (int) Order::findOrFail(7)->status);
    }

    public function test_changes_to_order_or_payment_invalidate_session(): void
    {
        $token = $this->createSession();
        DB::table('v2_order')->where('id', 7)->update(['handling_amount' => 501]);
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
        DB::table('v2_order')->where('id', 7)->update(['handling_amount' => 500, 'payment_id' => 2]);
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
        DB::table('v2_order')->where('id', 7)->update(['payment_id' => 1]);
        $payment = Payment::findOrFail(1);
        $config = $payment->config;
        $config['amount_divisor'] = 200;
        $payment->config = $config;
        $payment->save();
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
    }

    public function test_expired_session_is_rejected_without_cancelling_order(): void
    {
        $token = $this->createSession();
        $key = 'sepay_checkout:' . hash('sha256', $token);
        $session = Cache::get($key);
        $session['expires_at'] = time() - 1;
        Cache::put($key, $session, 60);
        $this->withToken($token)->getJson('/api/v1/guest/payment/session/status')->assertStatus(401);
        $this->assertSame(Order::STATUS_PENDING, (int) Order::findOrFail(7)->status);
    }

    public function test_expired_order_cannot_create_session_or_cancel_order(): void
    {
        DB::table('v2_order')->where('id', 7)->update(['created_at' => time() - 1800]);
        try {
            $this->createSession();
            $this->fail('Expired order accepted');
        } catch (ApiException $exception) {
            $this->assertSame(Order::STATUS_PENDING, (int) Order::findOrFail(7)->status);
        }
    }
}
