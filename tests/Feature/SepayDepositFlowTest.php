<?php

namespace Tests\Feature;

use App\Http\Controllers\V1\User\DepositController;
use App\Models\User;
use App\Services\SepayDepositService;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SepayDepositFlowTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        config()->set('database.connections.sqlite.url', null);
        DB::purge('sqlite');

        Schema::create('v2_user', function (Blueprint $table) {
            $table->increments('id');
            $table->integer('balance');
            $table->integer('updated_at');
        });
        Schema::create('v2_payment', function (Blueprint $table) {
            $table->increments('id');
            $table->string('payment');
            $table->text('config');
            $table->boolean('enable');
        });
        Schema::create('v2_order', function (Blueprint $table) {
            $table->increments('id');
            $table->string('callback_no')->nullable();
        });
        $migration = require base_path('database/migrations/2026_12_07_000001_create_sepay_deposits_table.php');
        $migration->up();

        DB::table('v2_user')->insert([
            ['id' => 1, 'balance' => 0, 'updated_at' => time()],
            ['id' => 2, 'balance' => 0, 'updated_at' => time()],
        ]);
        DB::table('v2_payment')->insert([
            'id' => 1,
            'payment' => 'Sepay',
            'enable' => true,
            'config' => json_encode(['bank_code' => 'TEST', 'account_number' => '123', 'account_name' => 'TEST ACCOUNT']),
        ]);
    }

    public function test_created_deposit_is_scoped_and_credited_only_once(): void
    {
        $request = Request::create('/test-deposit', 'POST', ['amount' => 16000, 'method' => 1]);
        $request->setUserResolver(fn () => User::findOrFail(1));
        $controller = app(DepositController::class);
        $response = $controller->create($request);
        $this->assertSame(200, $response->getStatusCode());
        $deposit = $response->getData(true)['data'];
        $this->assertMatchesRegularExpression('/^NAP[A-F0-9]{16}$/', $deposit['payment_code']);
        $this->assertSame(16000, $deposit['amount']);
        $this->assertSame(0, $deposit['status']);

        $other = Request::create('/test-deposit', 'GET', ['code' => $deposit['payment_code']]);
        $other->setUserResolver(fn () => User::findOrFail(2));
        $this->assertSame(404, $controller->detail($other)->getStatusCode());

        $service = app(SepayDepositService::class);
        $this->assertTrue($service->record($deposit['payment_code'], 1, '123', 16000, 'test-transaction'));
        $this->assertTrue($service->record($deposit['payment_code'], 1, '123', 16000, 'test-transaction'));
        $this->assertSame(1600000, (int) DB::table('v2_user')->where('id', 1)->value('balance'));
        $this->assertSame(3, (int) DB::table('sepay_deposits')->where('payment_code', $deposit['payment_code'])->value('status'));
    }
}
