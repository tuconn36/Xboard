<?php

namespace Tests\Feature;

use App\Services\SepayDepositService;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SepayDepositServiceTest extends TestCase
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
        Schema::create('v2_order', function (Blueprint $table) {
            $table->increments('id');
            $table->string('callback_no')->nullable();
        });
        Schema::create('sepay_deposits', function (Blueprint $table) {
            $table->increments('id');
            $table->integer('user_id');
            $table->integer('payment_id');
            $table->string('payment_code')->unique();
            $table->integer('amount');
            $table->string('account');
            $table->integer('status');
            $table->string('transaction_id')->nullable()->unique();
            $table->integer('paid_at')->nullable();
        });
        DB::table('v2_user')->insert(['id' => 1, 'balance' => 100, 'updated_at' => time()]);
        DB::table('sepay_deposits')->insert([
            ['id' => 1, 'user_id' => 1, 'payment_id' => 2, 'payment_code' => 'NAP0000000000000001', 'amount' => 10000, 'account' => '123', 'status' => 0],
            ['id' => 2, 'user_id' => 1, 'payment_id' => 2, 'payment_code' => 'NAP0000000000000002', 'amount' => 10000, 'account' => '123', 'status' => 0],
        ]);
    }

    public function test_credits_once_and_checks_payment_and_amount(): void
    {
        $service = app(SepayDepositService::class);
        $code = 'NAP0000000000000001';
        $this->assertFalse($service->record($code, 3, '123', 10000, 'tx1'));
        $this->assertFalse($service->record($code, 2, '123', 9999, 'tx1'));
        $this->assertFalse($service->record($code, 2, 'wrong', 10000, 'tx1'));
        $this->assertTrue($service->record($code, 2, '123', 10000, 'tx1'));
        $this->assertTrue($service->record($code, 2, '123', 10000, 'tx1'));
        $this->assertFalse($service->record($code, 2, '123', 10000, 'tx2'));
        $this->assertSame(1000100, (int) DB::table('v2_user')->where('id', 1)->value('balance'));
    }

    public function test_reused_transaction_rolls_back_the_other_credit(): void
{
    $service = app(SepayDepositService::class);

    $this->assertTrue(
        $service->record(
            'NAP0000000000000001',
            2,
            '123',
            10000,
            'tx1'
        )
    );

    $this->assertFalse(
        $service->record(
            'NAP0000000000000002',
            2,
            '123',
            10000,
            'tx1'
        )
    );

    // Chỉ giao dịch đầu tiên được cộng tiền.
    $this->assertSame(
        1000100,
        (int) DB::table('v2_user')->where('id', 1)->value('balance')
    );

    // Đơn thứ hai vẫn đang chờ thanh toán.
    $this->assertSame(
        0,
        (int) DB::table('sepay_deposits')->where('id', 2)->value('status')
    );
}

    public function test_balance_overflow_is_rejected(): void
    {
        DB::table('v2_user')->where('id', 1)->update(['balance' => 2147483600]);
        $this->assertFalse(app(SepayDepositService::class)->record('NAP0000000000000001', 2, '123', 10000, 'tx1'));
        $this->assertSame(0, (int) DB::table('sepay_deposits')->where('id', 1)->value('status'));
    }
}
