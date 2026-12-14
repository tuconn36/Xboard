<?php


namespace App\Http\Requests\Admin;

use App\Models\Server;
use Illuminate\Foundation\Http\FormRequest;

class ServerSave extends FormRequest
{
    private const UTLS_RULES = [
        'utls.enabled' => 'nullable|boolean',
        'utls.fingerprint' => 'nullable|string',
    ];

    private const MULTIPLEX_RULES = [
        'multiplex.enabled' => 'nullable|boolean',
        'multiplex.protocol' => 'nullable|string',
        'multiplex.max_connections' => 'nullable|integer',
        'multiplex.min_streams' => 'nullable|integer',
        'multiplex.max_streams' => 'nullable|integer',
        'multiplex.padding' => 'nullable|boolean',
        'multiplex.brutal.enabled' => 'nullable|boolean',
        'multiplex.brutal.up_mbps' => 'nullable|integer',
        'multiplex.brutal.down_mbps' => 'nullable|integer',
    ];

    private const ECH_RULES = [
        'enabled' => 'nullable|boolean',
        'config' => 'nullable|string',
        'query_server_name' => 'nullable|string',
        'key' => 'nullable|string',
    ];

    private const REALITY_RULES = [
        'reality_settings.allow_insecure' => 'nullable|boolean',
        'reality_settings.server_name' => 'nullable|string',
        'reality_settings.server_port' => 'nullable|integer',
        'reality_settings.public_key' => 'nullable|string',
        'reality_settings.private_key' => 'nullable|string',
        'reality_settings.short_id' => 'nullable|string',
    ];

    private const PROTOCOL_RULES = [
        'shadowsocks' => [
            'cipher' => 'required|string',
            'obfs' => 'nullable|string',
            'obfs_settings.path' => 'nullable|string',
            'obfs_settings.host' => 'nullable|string',
            'plugin' => 'nullable|string',
            'plugin_opts' => 'nullable|string',
        ],
        'vmess' => [
            'tls' => 'required|integer',
            'network' => 'required|string',
            'network_settings' => 'nullable|array',
            'rules' => 'nullable|array',
        ],
        'trojan' => [
            'tls' => 'nullable|integer',
            'network' => 'required|string',
            'network_settings' => 'nullable|array',
            'server_name' => 'nullable|string',
            'allow_insecure' => 'nullable|boolean',
        ],
        'hysteria' => [
            'version' => 'required|integer',
            'alpn' => 'nullable|string',
            'obfs.open' => 'nullable|boolean',
            'obfs.type' => 'string|nullable',
            'obfs.password' => 'string|nullable',
            'bandwidth.up' => 'nullable|integer',
            'bandwidth.down' => 'nullable|integer',
            'hop_interval' => 'integer|nullable',
        ],
        'vless' => [
            'tls' => 'required|integer',
            'network' => 'required|string',
            'network_settings' => 'nullable|array',
            'flow' => 'nullable|string',
            'encryption' => 'nullable|array',
            'encryption.enabled' => 'nullable|boolean',
            'encryption.encryption' => 'nullable|string',
            'encryption.decryption' => 'nullable|string',
        ],
        'socks' => [
            'tls' => 'nullable|integer',
        ],
        'naive' => [
            'tls' => 'required|integer',
        ],
        'http' => [
            'tls' => 'required|integer',
        ],
        'tuic' => [
            'version' => 'nullable|integer',
            'congestion_control' => 'nullable|string',
            'alpn' => 'nullable|array',
            'udp_relay_mode' => 'nullable|string',
        ],
        'mieru' => [
            'transport' => 'required|string|in:TCP,UDP',
            'traffic_pattern' => 'string',
        ],
        'anytls' => [
            'tls' => 'nullable|array',
            'alpn' => 'nullable|string',
            'padding_scheme' => 'nullable|array',
        ],
    ];

    private function getBaseRules(): array
    {
        return [
            'type' => 'required|in:' . implode(',', Server::VALID_TYPES),
            'spectific_key' => 'nullable|string',
            'code' => 'nullable|string',
            'show' => '',
            'name' => 'required|string',
            'group_ids' => 'nullable|array',
            'route_ids' => 'nullable|array',
            'parent_id' => 'nullable|integer',
            'machine_id' => 'nullable|integer',
            'enabled' => 'nullable|boolean',
            'host' => 'required',
            'port' => 'required',
            'server_port' => 'required',
            'tags' => 'nullable|array',
            'excludes' => 'nullable|array',
            'ips' => 'nullable|array',
            'rate' => 'required|numeric',
            'rate_time_enable' => 'nullable|boolean',
            'rate_time_ranges' => 'nullable|array',
            'custom_outbounds' => 'nullable|array',
            'custom_routes' => 'nullable|array',
            'cert_config' => 'nullable|array',
            'rate_time_ranges.*.start' => 'required_with:rate_time_ranges|string|date_format:H:i',
            'rate_time_ranges.*.end' => 'required_with:rate_time_ranges|string|date_format:H:i',
            'rate_time_ranges.*.rate' => 'required_with:rate_time_ranges|numeric|min:0',
            'protocol_settings' => 'array',
            'transfer_enable' => 'nullable|integer|min:0',
        ];
    }

    private function getProtocolRules(string $type): array
    {
        $rules = self::PROTOCOL_RULES[$type] ?? [];

        return match ($type) {
            'vmess' => array_merge(
                $rules,
                $this->buildTlsSettingsRules(),
                self::MULTIPLEX_RULES,
                self::UTLS_RULES,
            ),
            'trojan' => array_merge(
                $rules,
                $this->buildTlsSettingsRules(includeRoot: true),
                self::REALITY_RULES,
                self::MULTIPLEX_RULES,
                self::UTLS_RULES,
            ),
            'hysteria' => array_merge(
                $rules,
                $this->buildTlsObjectRules(),
            ),
            'tuic' => array_merge(
                $rules,
                $this->buildTlsObjectRules(),
            ),
            'mieru' => array_merge(
                $rules,
                self::MULTIPLEX_RULES,
            ),
            'vless' => array_merge(
                $rules,
                $this->buildTlsSettingsRules(),
                self::REALITY_RULES,
                self::MULTIPLEX_RULES,
                self::UTLS_RULES,
            ),
            'socks', 'naive', 'http' => array_merge(
                $rules,
                $this->buildTlsSettingsRules(includeRoot: $type !== 'socks'),
            ),
            'anytls' => array_merge(
                $rules,
                $this->buildTlsObjectRules(includeRoot: true),
            ),
            default => $rules,
        };
    }

    private function buildTlsSettingsRules(bool $includeRoot = false): array
    {
        return array_merge(
            $includeRoot ? ['tls_settings' => 'nullable|array'] : [],
            [
                'tls_settings.server_name' => 'nullable|string',
                'tls_settings.allow_insecure' => 'nullable|boolean',
                'tls_settings.ech' => 'nullable|array',
            ],
            $this->prefixRules('tls_settings.ech.', self::ECH_RULES),
        );
    }

    private function buildTlsObjectRules(bool $includeRoot = false): array
    {
        return array_merge(
            $includeRoot ? ['tls' => 'nullable|array'] : [],
            [
                'tls.server_name' => 'nullable|string',
                'tls.allow_insecure' => 'nullable|boolean',
                'tls.ech' => 'nullable|array',
            ],
            $this->prefixRules('tls.ech.', self::ECH_RULES),
        );
    }

    private function prefixRules(string $prefix, array $rules): array
    {
        $result = [];
        foreach ($rules as $field => $rule) {
            $result[$prefix . $field] = $rule;
        }
        return $result;
    }

    public function rules(): array
    {
        $type = $this->input('type');
        $rules = $this->getBaseRules();
        $protocolRules = $this->getProtocolRules($type);

        foreach ($protocolRules as $field => $rule) {
            $rules['protocol_settings.' . $field] = $rule;
        }

        return $rules;
    }

    public function attributes(): array
    {
        return [
            'protocol_settings.cipher' => 'Phương thức mã hóa',
            'protocol_settings.obfs' => 'Loại ngụy trang',
            'protocol_settings.network' => 'Giao thức truyền tải',
            'protocol_settings.port_range' => 'Phạm vi cổng',
            'protocol_settings.traffic_pattern' => 'Mẫu lưu lượng',
            'protocol_settings.transport' => 'Phương thức truyền tải',
            'protocol_settings.version' => 'Phiên bản giao thức',
            'protocol_settings.password' => 'Mật khẩu',
            'protocol_settings.handshake.server' => 'Máy chủ bắt tay',
            'protocol_settings.handshake.server_port' => 'Cổng bắt tay',
            'protocol_settings.multiplex.enabled' => 'Ghép kênh',
            'protocol_settings.multiplex.protocol' => 'Giao thức ghép kênh',
            'protocol_settings.multiplex.max_connections' => 'Số kết nối tối đa',
            'protocol_settings.multiplex.min_streams' => 'Số luồng tối thiểu',
            'protocol_settings.multiplex.max_streams' => 'Số luồng tối đa',
            'protocol_settings.multiplex.padding' => 'Đệm ghép kênh',
            'protocol_settings.multiplex.brutal.enabled' => 'Tăng tốc Brutal',
            'protocol_settings.multiplex.brutal.up_mbps' => 'Tốc độ tải lên Brutal',
            'protocol_settings.multiplex.brutal.down_mbps' => 'Tốc độ tải xuống Brutal',
            'protocol_settings.utls.enabled' => 'uTLS',
            'protocol_settings.utls.fingerprint' => 'Dấu vân tay uTLS',
            'protocol_settings.tls_settings.ech.enabled' => 'ECH',
            'protocol_settings.tls_settings.ech.config' => 'Cấu hình ECH',
            'protocol_settings.tls_settings.ech.query_server_name' => 'Tên miền truy vấn ECH',
            'protocol_settings.tls_settings.ech.key' => 'Khóa ECH',
            'protocol_settings.tls.ech.enabled' => 'ECH',
            'protocol_settings.tls.ech.config' => 'Cấu hình ECH',
            'protocol_settings.tls.ech.query_server_name' => 'Tên miền truy vấn ECH',
            'protocol_settings.tls.ech.key' => 'Khóa ECH',
        ];
    }

    public function messages()
    {
        return [
            'name.required' => 'Tên nút không được để trống',
            'group_ids.required' => 'Nhóm quyền không được để trống',
            'group_ids.array' => 'Danh sách nhóm quyền không hợp lệ',
            'route_ids.array' => 'Danh sách nhóm định tuyến không hợp lệ',
            'parent_id.integer' => 'ID nút cha không hợp lệ',
            'host.required' => 'Địa chỉ nút không được để trống',
            'port.required' => 'Cổng kết nối không được để trống',
            'server_port.required' => 'Cổng máy chủ backend không được để trống',
            'tls.required' => 'TLS không được để trống',
            'tags.array' => 'Danh sách thẻ không hợp lệ',
            'rate.required' => 'Hệ số lưu lượng không được để trống',
            'rate.numeric' => 'Hệ số lưu lượng không hợp lệ',
            'network.required' => 'Giao thức truyền tải không được để trống',
            'network.in' => 'Giao thức truyền tải không hợp lệ',
            'networkSettings.array' => 'Cấu hình giao thức truyền tải không hợp lệ',
            'ruleSettings.array' => 'Cấu hình quy tắc không hợp lệ',
            'tlsSettings.array' => 'Cấu hình TLS không hợp lệ',
            'dnsSettings.array' => 'Cấu hình DNS không hợp lệ',
            'protocol_settings.*.required' => ':attribute không được để trống',
            'protocol_settings.*.required_if' => ':attribute không được để trống',
            'protocol_settings.*.string' => ':attribute phải là chuỗi',
            'protocol_settings.*.integer' => ':attribute phải là số nguyên',
            'protocol_settings.*.in' => 'Giá trị của :attribute không hợp lệ',
            'transfer_enable.integer' => 'Giới hạn lưu lượng phải là số nguyên',
            'transfer_enable.min' => 'Giới hạn lưu lượng không được nhỏ hơn 0',
        ];
    }
}
