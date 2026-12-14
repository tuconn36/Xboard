<?php

namespace Tests\Feature;

use App\Services\SepayDepositService;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Mockery;
use Plugin\Sepay\Plugin;
use Tests\TestCase;

class SepayWebhookVerificationTest extends TestCase
{
    private Plugin $plugin;

    protected function setUp(): void
    {
        parent::setUp();
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        config()->set('database.connections.sqlite.url', null);
        DB::purge('sqlite');

        Schema::create('v2_order', function (Blueprint $table) {
            $table->increments('id');
            $table->string('trade_no');
            $table->integer('payment_id');
            $table->integer('status');
            $table->integer('total_amount');
            $table->integer('handling_amount')->nullable();
            $table->string('callback_no')->nullable();
        });
        DB::table('v2_order')->insert([
            'id' => 98,
            'trade_no' => 'test-order',
            'payment_id' => 1,
            'status' => 0,
            'total_amount' => 1600000,
            'handling_amount' => null,
        ]);

        if (!class_exists(Plugin::class, false)) {
            require_once base_path('plugins-core/Sepay/Plugin.php');
        }
        $this->plugin = new Plugin('sepay');
        $this->plugin->setConfig([
            'id' => 1,
            'account_number' => '123',
            'webhook_secret' => 'test-secret',
            'amount_divisor' => 100,
        ]);
    }

    private function verify(array $payload, ?int $timestamp = null, string $secret = 'test-secret'): array|bool
    {
        $body = json_encode($payload, JSON_THROW_ON_ERROR);
        $timestamp = (string) ($timestamp ?? time());
        $request = Request::create('/test-sepay', 'POST', [], [], [], [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_X_SEPAY_TIMESTAMP' => $timestamp,
            'HTTP_X_SEPAY_SIGNATURE' => 'sha256=' . hash_hmac('sha256', $timestamp . '.' . $body, $secret),
        ], $body);
        $this->app->instance('request', $request);

        return $this->plugin->notify($request->input());
    }

    private function orderPayload(): array
    {
        return [
            'id' => 1001,
            'transferType' => 'in',
            'accountNumber' => '123',
            'transferAmount' => 16000,
            'content' => 'ZEN098',
        ];
    }

    public function test_valid_order_webhook_returns_matching_order(): void
    {
        $result = $this->verify($this->orderPayload());

        $this->assertIsArray($result);
        $this->assertSame('test-order', $result['trade_no']);
        $this->assertSame('SEPAY-1001', $result['callback_no']);
    }

    public function test_invalid_signature_or_expired_timestamp_is_rejected(): void
    {
        $this->assertFalse($this->verify($this->orderPayload(), secret: 'wrong-secret'));
        $this->assertFalse($this->verify($this->orderPayload(), time() - 301));
    }

    public function test_wrong_order_amount_account_or_memo_is_rejected(): void
    {
        $payload = $this->orderPayload();
        $this->assertFalse($this->verify(array_replace($payload, ['transferAmount' => 15999])));
        $this->assertFalse($this->verify(array_replace($payload, ['accountNumber' => '456'])));
        $this->assertFalse($this->verify(array_replace($payload, ['content' => 'ZEN098 ZEN098'])));
    }

    public function test_valid_deposit_webhook_calls_deposit_service(): void
    {
        $service = Mockery::mock(SepayDepositService::class);
        $service->shouldReceive('record')
            ->once()
            ->with('NAP0000000000000001', 1, '123', 16000, '1002')
            ->andReturn(true);
        $this->app->instance(SepayDepositService::class, $service);

        $result = $this->verify(array_replace($this->orderPayload(), [
            'id' => 1002,
            'content' => 'NAP0000000000000001',
        ]));

        $this->assertIsArray($result);
        $this->assertTrue($result['deposit_processed']);
    }
}
