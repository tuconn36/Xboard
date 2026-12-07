<?php

namespace Tests\Unit\Services;

use App\Services\PaymentService;
use Tests\TestCase;

class PaymentServiceTest extends TestCase
{
    public function test_pay_passes_order_id_to_payment_plugin(): void
    {
        $plugin = new class {
            public array $order;

            public function pay($order): array
            {
                $this->order = $order;
                return ['type' => 0, 'data' => 'qr'];
            }
        };

        $service = new class($plugin) extends PaymentService {
            public function __construct($plugin)
            {
                $this->payment = $plugin;
                $this->config = ['uuid' => 'test', 'notify_domain' => ''];
                $this->method = 'Sepay';
            }
        };

        $service->pay([
            'order_id' => 42,
            'trade_no' => 'test-order',
            'total_amount' => 10000,
            'user_id' => 1,
            'stripe_token' => null,
        ]);

        $this->assertSame(42, $plugin->order['order_id']);
    }
}
