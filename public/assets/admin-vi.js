/* Bản dịch giao diện admin: không chỉnh sửa các tệp trong submodule admin. */
(function () {
  var translations = window.XBOARD_TRANSLATIONS && window.XBOARD_TRANSLATIONS['zh-CN'];
  if (!translations) return;

  var vietnamese = {
    giftCard: {
      title: 'Quản lý thẻ quà tặng', description: 'Quản lý mẫu thẻ quà tặng, mã đổi thưởng và lịch sử sử dụng.',
      tabs: { templates: 'Quản lý mẫu', codes: 'Quản lý mã đổi thưởng', usages: 'Lịch sử sử dụng', statistics: 'Thống kê' },
      template: {
        title: 'Quản lý mẫu', description: 'Tạo, chỉnh sửa và xóa mẫu thẻ quà tặng.',
        table: { title: 'Danh sách mẫu', columns: { name: 'Tên', type: 'Loại', status: 'Trạng thái', sort: 'Thứ tự', rewards: 'Phần thưởng', created_at: 'Thời gian tạo', actions: 'Thao tác', no_rewards: 'Không có phần thưởng' } },
        form: {
          add: 'Thêm mẫu', edit: 'Chỉnh sửa mẫu', name: { label: 'Tên mẫu', placeholder: 'Nhập tên mẫu', required: 'Vui lòng nhập tên mẫu' },
          sort: { label: 'Thứ tự', placeholder: 'Số càng nhỏ càng được xếp trước' }, type: { label: 'Loại', placeholder: 'Chọn loại thẻ quà tặng' },
          description: { label: 'Mô tả', placeholder: 'Nhập mô tả thẻ quà tặng' },
          status: { label: 'Trạng thái', description: 'Khi tắt, mẫu này không thể dùng để tạo hoặc đổi thẻ quà tặng mới.' },
          display: { title: 'Hiển thị' }, theme_color: { label: 'Màu chủ đề' }, icon: { label: 'Biểu tượng', placeholder: 'Nhập URL biểu tượng' },
          background_image: { label: 'Ảnh nền', placeholder: 'Nhập URL ảnh nền' },
          conditions: {
            title: 'Điều kiện sử dụng', new_user_max_days: { label: 'Giới hạn số ngày từ khi người dùng mới đăng ký', placeholder: 'Ví dụ: 7 (chỉ dành cho người đăng ký trong vòng 7 ngày)' },
            new_user_only: { label: 'Chỉ dành cho người dùng mới' }, paid_user_only: { label: 'Chỉ dành cho người dùng đã thanh toán' },
            require_invite: { label: 'Yêu cầu có người giới thiệu' },
            allowed_plans: { label: 'Gói được phép', placeholder: 'Chọn gói được phép đổi (để trống nếu không giới hạn)' },
            disallowed_plans: { label: 'Gói không được phép', placeholder: 'Chọn gói không được phép đổi (để trống nếu không giới hạn)' }
          },
          limits: {
            title: 'Giới hạn sử dụng', max_use_per_user: { label: 'Số lần sử dụng tối đa mỗi người dùng', placeholder: 'Để trống nếu không giới hạn' },
            cooldown_hours: { label: 'Thời gian chờ giữa các thẻ cùng loại (giờ)', placeholder: 'Để trống nếu không giới hạn' },
            invite_reward_rate: { label: 'Tỷ lệ thưởng cho người giới thiệu', placeholder: 'Ví dụ: 0.2 (tương ứng 20%)', description: 'Nếu người sử dụng có người giới thiệu, phần thưởng của người giới thiệu = số dư được thưởng × tỷ lệ này' }
          },
          rewards: {
            title: 'Phần thưởng', balance: { label: 'Thưởng số dư (nhân dân tệ)', short_label: 'Số dư', placeholder: 'Nhập số tiền thưởng (nhân dân tệ)' },
            transfer_enable: { label: 'Thưởng lưu lượng (GB)', short_label: 'Lưu lượng', placeholder: 'Nhập lưu lượng thưởng (GB)' },
            expire_days: { label: 'Gia hạn hiệu lực (ngày)', short_label: 'Hiệu lực', placeholder: 'Nhập số ngày gia hạn' },
            transfer: { label: 'Thưởng lưu lượng (byte)', placeholder: 'Nhập lưu lượng thưởng (byte)' },
            days: { label: 'Gia hạn hiệu lực (ngày)', placeholder: 'Nhập số ngày gia hạn' },
            device_limit: { label: 'Tăng số thiết bị', short_label: 'Số thiết bị', placeholder: 'Nhập số thiết bị tăng thêm' },
            reset_package: { label: 'Đặt lại lưu lượng tháng hiện tại', description: 'Khi đổi thẻ, lưu lượng đã dùng của gói hiện tại sẽ được đặt về 0.' },
            reset_count: { description: 'Loại thẻ này sẽ đặt lại lưu lượng tháng hiện tại của người dùng.' },
            task_card: { description: 'Phần thưởng của thẻ nhiệm vụ được cấu hình trong hệ thống nhiệm vụ.' },
            plan_id: { label: 'Chỉ định gói', short_label: 'Gói', placeholder: 'Chọn một gói' },
            plan_validity_days: { label: 'Hiệu lực gói (ngày)', short_label: 'Hiệu lực gói', placeholder: 'Để trống để dùng thời hạn mặc định của gói' },
            random_rewards: { label: 'Nhóm phần thưởng ngẫu nhiên', add: 'Thêm phần thưởng ngẫu nhiên', weight: 'Trọng số' }
          },
          special_config: {
            title: 'Cấu hình đặc biệt', start_time: { label: 'Thời gian bắt đầu', placeholder: 'Chọn ngày bắt đầu' },
            end_time: { label: 'Thời gian kết thúc', placeholder: 'Chọn ngày kết thúc' }, festival_bonus: { label: 'Hệ số thưởng dịp lễ', placeholder: 'Ví dụ: 1.5 (tương ứng 1,5 lần)' }
          },
          submit: { saving: 'Đang lưu...', save: 'Lưu' }
        },
        actions: { edit: 'Chỉnh sửa', delete: 'Xóa', deleteConfirm: { title: 'Xác nhận xóa', description: 'Mẫu này sẽ bị xóa vĩnh viễn. Tiếp tục?', confirmText: 'Xóa' } }
      },
      code: {
        title: 'Quản lý mã đổi thưởng', description: 'Tạo, xem và xuất mã đổi thưởng thẻ quà tặng.',
        form: { generate: 'Tạo mã đổi thưởng', template_id: { label: 'Chọn mẫu', placeholder: 'Chọn mẫu để tạo mã' }, count: { label: 'Số lượng tạo' },
          prefix: { label: 'Tiền tố tùy chỉnh (không bắt buộc)' }, expires_hours: { label: 'Thời hạn (giờ)' }, max_usage: { label: 'Số lần sử dụng tối đa' },
          download_csv: 'Xuất CSV', submit: { generating: 'Đang tạo...', generate: 'Tạo ngay' } },
        generate: { title: 'Tạo mã đổi thưởng', template: 'Chọn mẫu', count: 'Số lượng tạo', prefix: 'Tiền tố tùy chỉnh', expires_hours: 'Thời hạn (giờ)', max_usage: 'Số lần sử dụng tối đa', submit: 'Tạo' },
        table: { title: 'Danh sách mã đổi thưởng', columns: { code: 'Mã đổi thưởng', template_name: 'Tên mẫu', status: 'Trạng thái', expires_at: 'Thời gian hết hạn', usage_count: 'Số lần đã dùng', max_usage: 'Số lần được dùng', created_at: 'Thời gian tạo' } },
        actions: { enable: 'Bật', disable: 'Tắt', export: 'Xuất', exportConfirm: { title: 'Xác nhận xuất', description: 'Xuất tất cả mã đổi thưởng trong đợt đã chọn thành tệp văn bản. Tiếp tục?', confirmText: 'Xuất' } },
        status: { '0': 'Chưa sử dụng', '1': 'Đã sử dụng', '2': 'Đã tắt', '3': 'Đã hết hạn' }
      },
      usage: { title: 'Lịch sử sử dụng', description: 'Xem lịch sử và chi tiết sử dụng thẻ quà tặng.',
        table: { columns: { code: 'Mã đổi thưởng', template_name: 'Tên mẫu', user_email: 'Email người dùng', rewards_given: 'Phần thưởng nhận được', invite_rewards: 'Thưởng giới thiệu', multiplier_applied: 'Hệ số áp dụng', ip_address: 'Địa chỉ IP', created_at: 'Thời gian sử dụng', actions: 'Thao tác' } }, actions: { view: 'Xem chi tiết' } },
      statistics: { title: 'Thống kê', description: 'Xem thống kê và phân tích sử dụng thẻ quà tặng.',
        total: { title: 'Tổng quan', templates_count: 'Tổng số mẫu', active_templates_count: 'Số mẫu đang hoạt động', codes_count: 'Tổng số mã', used_codes_count: 'Số mã đã dùng', usages_count: 'Số lượt sử dụng' },
        daily: { title: 'Lượt dùng hằng ngày', chart: 'Xu hướng sử dụng' }, type: { title: 'Thống kê theo loại', chart: 'Phân bố theo loại' },
        dateRange: { label: 'Khoảng ngày', start: 'Ngày bắt đầu', end: 'Ngày kết thúc' } },
      types: { '1': 'Thẻ quà tặng thông thường', '2': 'Thẻ quà tặng gói dịch vụ', '3': 'Thẻ quà tặng hộp bí ẩn', '4': 'Thẻ quà tặng nhiệm vụ' },
      common: { search: 'Tìm thẻ quà tặng...', reset: 'Đặt lại', filter: 'Lọc', export: 'Xuất', refresh: 'Làm mới', back: 'Quay lại', close: 'Đóng',
        confirm: 'Xác nhận', cancel: 'Hủy', enabled: 'Đã bật', disabled: 'Đã tắt', loading: 'Đang tải...', noData: 'Không có dữ liệu', success: 'Thao tác thành công', error: 'Thao tác thất bại' },
      messages: { formInvalid: 'Vui lòng kiểm tra dữ liệu biểu mẫu', templateCreated: 'Tạo mẫu thành công', templateUpdated: 'Cập nhật mẫu thành công',
        templateDeleted: 'Xóa mẫu thành công', codeGenerated: 'Tạo mã đổi thưởng thành công', generateCodeFailed: 'Tạo mã đổi thưởng thất bại',
        codeStatusUpdated: 'Cập nhật trạng thái mã thành công', updateCodeStatusFailed: 'Cập nhật trạng thái mã thất bại', codesExported: 'Xuất mã đổi thưởng thành công',
        createTemplateFailed: 'Tạo mẫu thất bại', updateTemplateFailed: 'Cập nhật mẫu thất bại', deleteTemplateFailed: 'Xóa mẫu thất bại', loadDataFailed: 'Tải dữ liệu thất bại', codesGenerated: 'Tạo mã đổi thưởng thành công' }
    },
    nav: {
      dashboard: 'Tổng quan', systemManagement: 'Quản lý hệ thống', systemConfig: 'Cấu hình hệ thống',
      themeConfig: 'Cấu hình giao diện', noticeManagement: 'Quản lý thông báo', pluginManagement: 'Quản lý plugin',
      pluginMenuDemo: 'Menu plugin (minh họa)', paymentConfig: 'Cấu hình thanh toán', knowledgeManagement: 'Quản lý bài viết',
      nodeManagement: 'Quản lý nút', machineManagement: 'Quản lý máy chủ', permissionGroupManagement: 'Quản lý nhóm quyền',
      routeManagement: 'Quản lý định tuyến', subscriptionManagement: 'Quản lý đăng ký', planManagement: 'Quản lý gói dịch vụ',
      orderManagement: 'Quản lý đơn hàng', couponManagement: 'Quản lý mã giảm giá', giftCardManagement: 'Quản lý thẻ quà tặng',
      userManagement: 'Quản lý người dùng', trafficResetLogs: 'Nhật ký đặt lại lưu lượng', ticketManagement: 'Quản lý yêu cầu hỗ trợ',
      pluginApps: 'Ứng dụng plugin'
    },
    sidebar: {
      dashboard: 'Tổng quan', systemManagement: 'Quản lý hệ thống', systemConfig: 'Cấu hình hệ thống',
      themeConfig: 'Cấu hình giao diện', noticeManagement: 'Quản lý thông báo', pluginManagement: 'Quản lý plugin',
      paymentConfig: 'Cấu hình thanh toán', knowledgeManagement: 'Quản lý bài viết', nodeManagement: 'Quản lý nút',
      permissionGroupManagement: 'Quản lý nhóm quyền', routeManagement: 'Quản lý định tuyến',
      subscriptionManagement: 'Quản lý đăng ký', planManagement: 'Quản lý gói dịch vụ', orderManagement: 'Quản lý đơn hàng',
      couponManagement: 'Quản lý mã giảm giá', userManagement: 'Quản lý người dùng', ticketManagement: 'Quản lý yêu cầu hỗ trợ'
    },
    common: {
      loading: 'Đang tải...', error: 'Lỗi', success: 'Thành công', save: 'Lưu', cancel: 'Hủy', confirm: 'Xác nhận',
      close: 'Đóng', delete: { success: 'Xóa thành công', failed: 'Xóa thất bại' }, edit: 'Chỉnh sửa', view: 'Xem',
      toggleNavigation: 'Ẩn/hiện điều hướng', toggleSidebar: 'Ẩn/hiện thanh bên', search: 'Tìm kiếm...',
      theme: { light: 'Sáng', dark: 'Tối', system: 'Theo hệ thống' }, user: 'Người dùng', settings: 'Cài đặt', logout: 'Đăng xuất',
      copy: { success: 'Sao chép thành công', failed: 'Sao chép thất bại', error: 'Sao chép thất bại', errorLog: 'Lỗi khi sao chép vào bộ nhớ tạm' },
      submit: 'Gửi', saving: 'Đang lưu...',
      table: {
        noData: 'Không có dữ liệu',
        pagination: {
          selected: 'Đã chọn {{selected}} / {{total}} mục', itemsPerPage: 'Mỗi trang', page: 'Trang',
          pageOf: 'trên {{total}} trang', firstPage: 'Trang đầu', previousPage: 'Trang trước', nextPage: 'Trang sau', lastPage: 'Trang cuối'
        },
        viewOptions: { button: 'Hiển thị cột', label: 'Chọn cột hiển thị' }
      },
      update: {
        title: 'Cập nhật hệ thống', newVersion: 'Có phiên bản mới', currentVersion: 'Phiên bản hiện tại',
        latestVersion: 'Phiên bản mới nhất', updateLater: 'Cập nhật sau', updateNow: 'Cập nhật ngay', updating: 'Đang cập nhật...',
        updateSuccess: 'Cập nhật thành công, hệ thống sẽ sớm khởi động lại', updateFailed: 'Cập nhật thất bại, vui lòng thử lại sau'
      },
      time: { day: 'ngày', hour: 'giờ' }, reset: 'Đặt lại', export: 'Xuất', currency: { yuan: 'nhân dân tệ' },
      http: {
        notLoggedIn: 'Chưa đăng nhập', unknownError: 'Lỗi không xác định', loginExpired: 'Phiên đăng nhập đã hết hạn',
        noPermission: 'Không có quyền', notFound: 'Không tìm thấy tài nguyên hoặc API', unknownException: 'Ngoại lệ không xác định'
      }
    },
    auth: {
      signIn: {
        title: 'Đăng nhập', description: 'Nhập email và mật khẩu để đăng nhập', email: 'Địa chỉ email', password: 'Mật khẩu',
        passwordPlaceholder: 'Nhập mật khẩu', forgotPassword: 'Quên mật khẩu?', submit: 'Đăng nhập', rememberMe: 'Ghi nhớ đăng nhập',
        resetPassword: { title: 'Đặt lại mật khẩu', description: 'Chạy lệnh sau trong thư mục trang web để đặt lại mật khẩu' },
        validation: {
          emailRequired: 'Vui lòng nhập địa chỉ email', emailInvalid: 'Địa chỉ email không hợp lệ',
          passwordRequired: 'Vui lòng nhập mật khẩu', passwordLength: 'Mật khẩu phải có ít nhất 7 ký tự'
        }
      }
    },
    search: { placeholder: 'Tìm menu và chức năng...', title: 'Điều hướng menu', noResults: 'Không tìm thấy kết quả', shortcut: { label: 'Tìm kiếm' } },
    plugin: {
      title: 'Quản lý plugin', description: 'Quản lý và cấu hình plugin hệ thống.', search: { placeholder: 'Tìm tên hoặc mô tả plugin...' },
      type: { placeholder: 'Chọn loại plugin', all: 'Tất cả loại' }, tabs: { all: 'Tất cả plugin', installed: 'Đã cài đặt', available: 'Có sẵn' },
      status: { enabled: 'Đã bật', disabled: 'Đã tắt', not_installed: 'Chưa cài đặt', protected: 'Được bảo vệ', filter_placeholder: 'Trạng thái cài đặt', all: 'Tất cả trạng thái', installed: 'Đã cài đặt', available: 'Có thể cài đặt' },
      button: { install: 'Cài đặt', upgrade: 'Nâng cấp', config: 'Cấu hình', enable: 'Bật', disable: 'Tắt', uninstall: 'Gỡ cài đặt', readme: 'Xem tài liệu', menuDemo: 'Menu minh họa' },
      upload: { button: 'Tải plugin lên', title: 'Tải plugin lên', description: 'Tải gói plugin (.zip)', dragText: 'Kéo gói plugin vào đây hoặc', clickText: 'chọn tệp', supportText: 'Chỉ hỗ trợ tệp .zip', uploading: 'Đang tải lên...', error: { format: 'Chỉ hỗ trợ tệp .zip' } },
      delete: { title: 'Xóa plugin', description: 'Xóa plugin này? Không thể hoàn tác.', button: 'Xóa' },
      uninstall: { title: 'Gỡ cài đặt plugin', description: 'Gỡ cài đặt plugin này? Dữ liệu plugin sẽ bị xóa.', button: 'Gỡ cài đặt' },
      upgrade: { title: 'Nâng cấp plugin', description: 'Nâng cấp plugin này? Plugin sẽ tạm thời không khả dụng trong quá trình nâng cấp.', button: 'Nâng cấp' },
      config: { title: 'Cấu hình', description: 'Thay đổi cấu hình plugin', save: 'Lưu', cancel: 'Hủy' }, readme: { title: 'Tài liệu plugin' }, author: 'Tác giả',
      messages: { installSuccess: 'Cài đặt plugin thành công', installError: 'Cài đặt plugin thất bại', upgradeSuccess: 'Nâng cấp plugin thành công', upgradeError: 'Nâng cấp plugin thất bại',
        uninstallSuccess: 'Gỡ cài đặt plugin thành công', uninstallError: 'Gỡ cài đặt plugin thất bại', enableSuccess: 'Bật plugin thành công', enableError: 'Bật plugin thất bại',
        disableSuccess: 'Tắt plugin thành công', disableError: 'Tắt plugin thất bại', configLoadError: 'Tải cấu hình plugin thất bại', configSaveSuccess: 'Lưu cấu hình thành công',
        configSaveError: 'Lưu cấu hình thất bại', uploadSuccess: 'Tải plugin lên thành công', uploadError: 'Tải plugin lên thất bại', deleteSuccess: 'Xóa plugin thành công', deleteError: 'Xóa plugin thất bại' }
    },
    theme: {
      title: 'Cấu hình giao diện', description: 'Cấu hình giao diện, bao gồm màu và cỡ chữ. Cấu hình này không có hiệu lực khi triển khai V2board tách riêng giao diện và máy chủ.',
      upload: { button: 'Tải giao diện lên', title: 'Tải giao diện lên', description: 'Tải gói giao diện hợp lệ (.zip) có đầy đủ cấu trúc tệp.', dragText: 'Kéo tệp giao diện vào đây hoặc', clickText: 'chọn tệp', supportText: 'Hỗ trợ gói giao diện .zip', uploading: 'Đang tải lên...', error: { format: 'Chỉ hỗ trợ tệp giao diện định dạng ZIP' } },
      preview: { title: 'Xem trước giao diện', imageCount: '{{current}} / {{total}}' },
      card: { version: 'Phiên bản: {{version}}', currentTheme: 'Giao diện hiện tại', activateTheme: 'Kích hoạt giao diện', configureTheme: 'Cài đặt giao diện', preview: 'Xem trước',
        delete: { title: 'Xóa giao diện', description: 'Xóa giao diện này? Không thể khôi phục sau khi xóa.', button: 'Xóa', error: { active: 'Không thể xóa giao diện đang sử dụng' } } },
      config: { title: 'Cấu hình giao diện {{name}}', description: 'Thay đổi kiểu dáng, bố cục và các tùy chọn hiển thị khác.', cancel: 'Hủy', save: 'Lưu', success: 'Lưu thành công' }
    },
    dashboard: {
      title: 'Tổng quan',
      stats: {
        newUsers: 'Người dùng mới', totalScore: 'Tổng điểm', monthlyUpload: 'Tải lên trong tháng', vsLastMonth: 'So với tháng trước',
        vsYesterday: 'So với hôm qua', todayIncome: 'Thu nhập hôm nay', monthlyIncome: 'Thu nhập tháng', totalIncome: 'Tổng thu nhập',
        totalUsers: 'Tổng người dùng', activeUsers: 'Người dùng hoạt động: {{count}}', totalOrders: 'Tổng đơn hàng', revenue: 'Doanh thu',
        todayRegistered: 'Đăng ký hôm nay', monthlyRegistered: 'Đăng ký trong tháng', onlineUsers: 'Người dùng trực tuyến',
        pendingTickets: 'Yêu cầu hỗ trợ chờ xử lý', hasPendingTickets: 'Có yêu cầu hỗ trợ cần xử lý', noPendingTickets: 'Không có yêu cầu chờ xử lý',
        pendingCommission: 'Hoa hồng chờ xử lý', hasPendingCommission: 'Có hoa hồng cần xác nhận', noPendingCommission: 'Không có hoa hồng chờ xử lý',
        monthlyNewUsers: 'Người dùng mới trong tháng', monthlyDownload: 'Tải xuống trong tháng', todayTraffic: 'Hôm nay: {{value}}',
        activeUserTrend: 'Xu hướng người dùng hoạt động', realtimeUsers: 'Người dùng theo thời gian thực', todayPeak: 'Cao nhất hôm nay', vsLastWeek: 'So với tuần trước'
      },
      trafficRank: {
        nodeTrafficRank: 'Xếp hạng lưu lượng nút', userTrafficRank: 'Xếp hạng lưu lượng người dùng', today: 'Hôm nay',
        last7days: '7 ngày gần đây', last30days: '30 ngày gần đây', customRange: 'Khoảng tùy chọn',
        selectTimeRange: 'Chọn khoảng thời gian', selectDateRange: 'Chọn khoảng ngày', currentTraffic: 'Lưu lượng hiện tại',
        previousTraffic: 'Lưu lượng kỳ trước', changeRate: 'Tỷ lệ thay đổi', recordTime: 'Thời gian ghi nhận'
      },
      overview: {
        title: 'Tổng quan doanh thu', thisMonth: 'Tháng này', lastMonth: 'Tháng trước', to: 'đến', selectTimeRange: 'Chọn khoảng thời gian',
        selectDate: 'Chọn ngày', last7Days: '7 ngày gần đây', last30Days: '30 ngày gần đây', last90Days: '90 ngày gần đây',
        last180Days: '180 ngày gần đây', lastYear: 'Một năm gần đây', customRange: 'Khoảng tùy chọn', amount: 'Số tiền', count: 'Số lượng',
        transactions: '{{count}} giao dịch', orderAmount: 'Giá trị đơn hàng', commissionAmount: 'Tiền hoa hồng', orderCount: 'Số đơn hàng',
        commissionCount: 'Số hoa hồng', totalIncome: 'Tổng thu nhập', totalCommission: 'Tổng hoa hồng',
        totalTransactions: 'Tổng cộng {{count}} giao dịch', avgOrderAmount: 'Giá trị đơn hàng trung bình:', commissionRate: 'Tỷ lệ hoa hồng:'
      },
      queue: {
        title: 'Trạng thái hàng đợi', jobDetails: 'Chi tiết tác vụ',
        status: {
          description: 'Trạng thái hoạt động của hàng đợi', running: 'Trạng thái hoạt động', normal: 'Bình thường', abnormal: 'Bất thường',
          waitTime: 'Thời gian chờ hiện tại: {{seconds}} giây', pending: 'Đang chờ', processing: 'Đang xử lý', completed: 'Hoàn tất', failed: 'Thất bại', cancelled: 'Đã hủy'
        },
        details: { description: 'Chi tiết xử lý hàng đợi', recentJobs: 'Số tác vụ gần đây', statisticsPeriod: 'Khoảng thời gian thống kê: {{hours}} giờ',
          jobsPerMinute: 'Số tác vụ mỗi phút', maxThroughput: 'Thông lượng tối đa: {{value}}', failedJobs7Days: 'Số lỗi trong 7 ngày', retentionPeriod: 'Lưu trong {{hours}} giờ',
          longestRunningQueue: 'Hàng đợi chạy lâu nhất', activeProcesses: 'Tiến trình đang hoạt động', id: 'ID tác vụ', type: 'Loại tác vụ', status: 'Trạng thái', progress: 'Tiến độ',
          createdAt: 'Thời gian tạo', updatedAt: 'Thời gian cập nhật', error: 'Thông tin lỗi', data: 'Dữ liệu tác vụ', result: 'Kết quả', duration: 'Thời gian xử lý', attempts: 'Số lần thử lại',
          nextRetry: 'Lần thử lại tiếp theo', failedJobsDetailTitle: 'Chi tiết tác vụ thất bại', viewFailedJobs: 'Xem chi tiết lỗi', jobDetailTitle: 'Chi tiết tác vụ', time: 'Thời gian',
          queue: 'Hàng đợi', name: 'Tên tác vụ', exception: 'Thông tin ngoại lệ', noFailedJobs: 'Không có tác vụ thất bại', connection: 'Loại kết nối', payload: 'Dữ liệu tác vụ', viewDetail: 'Xem chi tiết', action: 'Thao tác' },
        actions: { retry: 'Thử lại', cancel: 'Hủy', delete: 'Xóa', viewDetails: 'Xem chi tiết' },
        empty: 'Không có tác vụ trong hàng đợi', loading: 'Đang tải trạng thái hàng đợi...', error: 'Không thể tải trạng thái hàng đợi'
      },
      common: { refresh: 'Làm mới', close: 'Đóng', pagination: 'Trang {{current}}/{{total}}, tổng cộng {{count}} mục' }
    },
    user: {
      manage: { title: 'Quản lý người dùng', description: 'Thêm, xóa, chỉnh sửa và tìm kiếm người dùng.' },
      columns: {
        is_admin: 'Quản trị viên', is_staff: 'Nhân viên', email: 'Email', online_count: 'Thiết bị trực tuyến', status: 'Trạng thái',
        subscription: 'Gói đăng ký', group: 'Nhóm quyền', used_traffic: 'Lưu lượng đã dùng', total_traffic: 'Tổng lưu lượng',
        expire_time: 'Thời gian hết hạn', balance: 'Số dư', commission: 'Hoa hồng', register_time: 'Thời gian đăng ký', actions: 'Thao tác',
        next_reset_at: 'Lần đặt lại tiếp theo', device_limit: { unlimited: 'Không giới hạn thiết bị', limited: 'Tối đa {{count}} thiết bị trực tuyến cùng lúc' },
        status_text: { normal: 'Bình thường', banned: 'Đã khóa' },
        online_status: {
          online: 'Đang trực tuyến', never: 'Chưa từng trực tuyến', last_online: 'Trực tuyến lần cuối: {{time}}',
          offline_duration: { days: 'Ngoại tuyến: {{count}} ngày', hours: 'Ngoại tuyến: {{count}} giờ', minutes: 'Ngoại tuyến: {{count}} phút', seconds: 'Ngoại tuyến: {{count}} giây' }
        },
        expire_status: { permanent: 'Không hết hạn', expired: 'Đã hết hạn {{days}} ngày', remaining: 'Còn {{days}} ngày' },
        actions_menu: {
          edit: 'Chỉnh sửa', view_details: 'Xem chi tiết', assign_order: 'Phân bổ đơn hàng', copy_url: 'Sao chép URL đăng ký',
          reset_secret: 'Đặt lại UUID và URL đăng ký', reset_traffic: 'Đặt lại lưu lượng', orders: 'Đơn hàng của người dùng',
          invites: 'Lượt giới thiệu', traffic_records: 'Lịch sử lưu lượng', delete: 'Xóa', delete_confirm_title: 'Xác nhận xóa người dùng',
          delete_confirm_description: 'Thao tác này sẽ xóa vĩnh viễn người dùng {{email}} và toàn bộ dữ liệu liên quan, bao gồm đơn hàng, mã giảm giá, lịch sử lưu lượng và yêu cầu hỗ trợ. Không thể khôi phục. Tiếp tục?'
        }
      },
      filter: {
        selected: 'Đã chọn {{count}} mục', no_results: 'Không tìm thấy kết quả', clear: 'Xóa bộ lọc', search_placeholder: 'Tìm kiếm...',
        email_search: 'Tìm email người dùng...', advanced: 'Lọc nâng cao', reset: 'Đặt lại bộ lọc',
        sheet: {
          title: 'Lọc nâng cao', description: 'Thêm một hoặc nhiều điều kiện để tìm người dùng', conditions: 'Điều kiện lọc',
          add: 'Thêm điều kiện', condition: 'Điều kiện {{number}}', field: 'Chọn trường', operator: 'Chọn toán tử', value: 'Nhập giá trị',
          value_number: 'Nhập giá trị ({{unit}})', reset: 'Đặt lại', apply: 'Áp dụng bộ lọc'
        },
        fields: {
          email: 'Email', phone: 'Số điện thoại', id: 'ID người dùng', plan_id: 'Gói đăng ký', transfer_enable: 'Lưu lượng',
          total_used: 'Lưu lượng đã dùng', online_count: 'Thiết bị trực tuyến', expired_at: 'Thời gian hết hạn', banned: 'Trạng thái tài khoản',
          remark: 'Ghi chú', inviter_email: 'Email người giới thiệu', invite_user_id: 'ID người giới thiệu', is_admin: 'Quản trị viên', is_staff: 'Nhân viên'
        },
        operators: { contains: 'Chứa', eq: 'Bằng', gt: 'Lớn hơn', lt: 'Nhỏ hơn' },
        status: { normal: 'Bình thường', banned: 'Đã khóa' }, boolean: { true: 'Có', false: 'Không' }
      },
      generate: {
        button: 'Tạo người dùng', title: 'Tạo người dùng',
        form: {
          email: 'Email', email_prefix: 'Tài khoản (để trống khi tạo hàng loạt)', email_domain: 'Tên miền', password: 'Mật khẩu',
          password_placeholder: 'Để trống để dùng email làm mật khẩu', expire_time: 'Thời gian hết hạn',
          expire_time_placeholder: 'Chọn ngày hết hạn; để trống nếu không hết hạn', permanent: 'Không hết hạn', subscription: 'Gói đăng ký',
          subscription_none: 'Không có', generate_count: 'Số lượng tạo', generate_count_placeholder: 'Nhập số lượng để tạo hàng loạt',
          cancel: 'Hủy', submit: 'Tạo', success: 'Tạo thành công', download_csv: 'Xuất tệp CSV'
        }
      },
      edit: {
        button: 'Chỉnh sửa người dùng', title: 'Quản lý người dùng',
        form: {
          email: 'Email', phone_country: 'Quốc gia/vùng', phone: 'Số điện thoại', phone_placeholder: 'Nhập số điện thoại',
          email_placeholder: 'Nhập email', inviter_email: 'Email người giới thiệu', inviter_email_placeholder: 'Nhập email', password: 'Mật khẩu',
          password_placeholder: 'Nhập nếu muốn đổi mật khẩu', balance: 'Số dư', balance_placeholder: 'Nhập số dư',
          commission_balance: 'Số dư hoa hồng', commission_balance_placeholder: 'Nhập số dư hoa hồng', upload: 'Tải lên đã dùng',
          upload_placeholder: 'Tải lên đã dùng', download: 'Tải xuống đã dùng', download_placeholder: 'Tải xuống đã dùng',
          total_traffic: 'Lưu lượng', total_traffic_placeholder: 'Nhập lưu lượng', expire_time: 'Thời gian hết hạn',
          expire_time_placeholder: 'Chọn ngày hết hạn; để trống nếu không hết hạn', expire_time_specific: 'Thời gian cụ thể',
          expire_time_today: 'Đặt đến cuối ngày', expire_time_permanent: 'Không hết hạn', expire_time_1month: 'Một tháng',
          expire_time_3months: 'Ba tháng', expire_time_confirm: 'Xác nhận', subscription: 'Gói đăng ký', subscription_none: 'Không có',
          account_status: 'Trạng thái tài khoản', commission_type: 'Loại hoa hồng', commission_type_system: 'Theo cài đặt hệ thống',
          commission_type_cycle: 'Hoa hồng định kỳ', commission_type_onetime: 'Hoa hồng lần đầu', commission_rate: 'Tỷ lệ hoa hồng giới thiệu',
          commission_rate_placeholder: 'Để trống để dùng tỷ lệ của trang web', discount: 'Tỷ lệ giảm giá riêng',
          discount_placeholder: 'Để trống nếu không áp dụng giảm giá riêng', speed_limit: 'Giới hạn tốc độ', speed_limit_placeholder: 'Để trống nếu không giới hạn',
          device_limit: 'Giới hạn thiết bị', device_limit_placeholder: 'Để trống nếu không giới hạn', is_admin: 'Là quản trị viên',
          is_staff: 'Là nhân viên', remarks: 'Ghi chú', remarks_placeholder: 'Nhập ghi chú', cancel: 'Hủy', submit: 'Gửi', success: 'Cập nhật thành công'
        }
      },
      actions: {
        title: 'Thao tác', send_email: 'Gửi email', export_csv: 'Xuất CSV', traffic_reset_stats: 'Thống kê đặt lại lưu lượng', batch_ban: 'Khóa hàng loạt',
        confirm_ban: {
          title: 'Xác nhận khóa hàng loạt', filtered_description: 'Thao tác này sẽ khóa tất cả người dùng phù hợp với bộ lọc hiện tại. Không thể hoàn tác.',
          all_description: 'Thao tác này sẽ khóa tất cả người dùng trong hệ thống. Không thể hoàn tác.', cancel: 'Hủy', confirm: 'Xác nhận khóa', banning: 'Đang khóa...'
        }
      },
      traffic_reset: {
        title: 'Đặt lại lưu lượng', description: 'Đặt lại lưu lượng đã dùng của {{email}}', tabs: { reset: 'Đặt lại lưu lượng', history: 'Lịch sử đặt lại' },
        user_info: 'Thông tin người dùng', warning: {
          title: 'Lưu ý quan trọng', irreversible: 'Không thể hoàn tác việc đặt lại lưu lượng; hãy thao tác cẩn thận',
          reset_to_zero: 'Sau khi đặt lại, lưu lượng tải lên và tải xuống sẽ về 0', logged: 'Mọi thao tác đặt lại đều được ghi vào nhật ký hệ thống'
        },
        reason: { label: 'Lý do đặt lại', placeholder: 'Nhập lý do đặt lại lưu lượng (không bắt buộc)', optional: 'Trường không bắt buộc để ghi lại lý do' },
        confirm_reset: 'Xác nhận đặt lại', resetting: 'Đang đặt lại...', reset_success: 'Đặt lại lưu lượng thành công', reset_failed: 'Đặt lại lưu lượng thất bại',
        history: {
          summary: 'Tổng quan đặt lại', reset_count: 'Số lần đặt lại', last_reset: 'Lần đặt lại trước', next_reset: 'Lần đặt lại tiếp theo',
          never: 'Chưa từng đặt lại', no_schedule: 'Không có lịch đặt lại', records: 'Lịch sử đặt lại', recent_records: '10 lần đặt lại gần nhất',
          no_records: 'Chưa có lịch sử đặt lại', reset_time: 'Thời gian đặt lại', traffic_cleared: 'Lưu lượng đã xóa'
        },
        stats: {
          title: 'Thống kê đặt lại lưu lượng', description: 'Xem thống kê đặt lại lưu lượng của hệ thống', time_range: 'Khoảng thời gian thống kê',
          total_resets: 'Tổng số lần đặt lại', auto_resets: 'Tự động đặt lại', manual_resets: 'Đặt lại thủ công', cron_resets: 'Đặt lại theo lịch',
          in_period: '{{days}} ngày gần đây', breakdown: 'Phân bố loại đặt lại', breakdown_description: 'Tỷ lệ phần trăm của từng loại đặt lại',
          auto_percentage: 'Tỷ lệ tự động', manual_percentage: 'Tỷ lệ thủ công', cron_percentage: 'Tỷ lệ theo lịch',
          days_options: { week: 'Một tuần gần đây', month: 'Một tháng gần đây', quarter: 'Ba tháng gần đây', year: 'Một năm gần đây' }
        }
      },
      traffic_reset_logs: {
        title: 'Nhật ký đặt lại lưu lượng', description: 'Xem chi tiết các thao tác đặt lại lưu lượng trong hệ thống.',
        columns: { id: 'ID nhật ký', user: 'Người dùng', reset_type: 'Loại đặt lại', trigger_source: 'Nguồn kích hoạt', cleared_traffic: 'Lưu lượng đã xóa', cleared: 'Đã xóa', upload: 'Tải lên', download: 'Tải xuống', reset_time: 'Thời gian đặt lại', log_time: 'Thời gian ghi nhận' },
        filters: { search_user: 'Tìm email người dùng...', reset_type: 'Loại đặt lại', trigger_source: 'Nguồn kích hoạt', all_types: 'Tất cả loại', all_sources: 'Tất cả nguồn', start_date: 'Ngày bắt đầu', end_date: 'Ngày kết thúc',
          apply_date: 'Áp dụng bộ lọc', reset: 'Đặt lại bộ lọc', filter_title: 'Điều kiện lọc', filter_description: 'Đặt điều kiện để tìm lịch sử đặt lại lưu lượng.',
          reset_types: { monthly: 'Đặt lại theo tháng', first_day_month: 'Đặt lại ngày 1 hằng tháng', yearly: 'Đặt lại theo năm', first_day_year: 'Đặt lại ngày 1 tháng 1 hằng năm', manual: 'Đặt lại thủ công' },
          trigger_sources: { auto: 'Tự động', manual: 'Thủ công', cron: 'Tác vụ theo lịch' } },
        actions: { export: 'Xuất nhật ký', exporting: 'Đang xuất...', export_success: 'Xuất thành công', export_failed: 'Xuất thất bại' },
        trigger_descriptions: { manual: 'Quản trị viên đặt lại thủ công', cron: 'Tác vụ theo lịch của hệ thống', auto: 'Hệ thống tự kích hoạt theo điều kiện', other: 'Nguồn kích hoạt khác' }
      },
      messages: {
        success: 'Thành công', error: 'Lỗi', export: { success: 'Xuất thành công', failed: 'Xuất thất bại' },
        batch_ban: { success: 'Khóa hàng loạt thành công', failed: 'Khóa hàng loạt thất bại' },
        send_mail: { success: 'Gửi email thành công', failed: 'Gửi email thất bại', required_fields: 'Vui lòng điền các trường bắt buộc' }
      },
      send_mail: { title: 'Gửi email', description: 'Gửi email cho người dùng đã chọn hoặc đã lọc', subject: 'Chủ đề', content: 'Nội dung', sending: 'Đang gửi...', send: 'Gửi' },
      dialog: {
        title: 'Chi tiết người dùng', basicInfo: 'Thông tin cơ bản', subscriptionInfo: 'Thông tin đăng ký', trafficInfo: 'Thông tin lưu lượng',
        financialInfo: 'Thông tin tài chính', activityInfo: 'Thông tin hoạt động', inviteInfo: 'Thông tin giới thiệu', timeInfo: 'Thông tin thời gian',
        subscriptionUrl: 'Liên kết đăng ký',
        fields: {
          userId: 'ID người dùng', email: 'Email', phone: 'Số điện thoại', remarks: 'Ghi chú', subscriptionPlan: 'Gói đăng ký', permissionGroup: 'Nhóm quyền',
          expiredAt: 'Thời gian hết hạn', deviceLimit: 'Giới hạn thiết bị', speedLimit: 'Giới hạn tốc độ', transferEnable: 'Tổng lưu lượng',
          uploadUsed: 'Tải lên đã dùng', downloadUsed: 'Tải xuống đã dùng', totalUsed: 'Tổng đã dùng', lastResetAt: 'Lần đặt lại trước',
          nextResetAt: 'Lần đặt lại tiếp theo', resetCount: 'Số lần đặt lại', balance: 'Số dư', commissionBalance: 'Số dư hoa hồng',
          commissionType: 'Loại hoa hồng', commissionRate: 'Tỷ lệ hoa hồng', lastLoginAt: 'Lần đăng nhập cuối', lastLoginIp: 'IP đăng nhập cuối',
          lastOnlineAt: 'Trực tuyến lần cuối', onlineCount: 'Thiết bị trực tuyến', inviteUser: 'Người giới thiệu', inviteUserId: 'ID người giới thiệu',
          createdAt: 'Thời gian tạo', updatedAt: 'Thời gian cập nhật', subscribeUrl: 'Liên kết đăng ký'
        }
      },
      status: { normal: 'Bình thường', banned: 'Đã khóa', admin: 'Quản trị viên', staff: 'Nhân viên' }
    },
    subscribe: {
      plan: {
        title: 'Gói đăng ký', add: 'Thêm gói', search: 'Tìm gói...', sort: { edit: 'Chỉnh sửa thứ tự', save: 'Lưu thứ tự' },
        columns: {
          show: 'Hiển thị', sell: 'Bán mới', renew: 'Gia hạn', renew_tooltip: 'Cho phép người đã mua gia hạn khi gói ngừng bán',
          name: 'Tên', stats: 'Thống kê', group: 'Nhóm quyền', price: 'Giá', actions: 'Thao tác', edit: 'Chỉnh sửa', delete: 'Xóa',
          delete_confirm: { title: 'Xác nhận xóa', description: 'Gói đăng ký sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?', success: 'Xóa thành công' },
          price_period: {
            monthly: 'Hàng tháng', quarterly: 'Hàng quý', half_yearly: '6 tháng', yearly: 'Hàng năm', two_yearly: '2 năm',
            three_yearly: '3 năm', onetime: 'Gói lưu lượng', reset_traffic: 'Gói đặt lại lưu lượng', no_price: 'Chưa có giá',
            unit: { month: 'tệ/tháng', quarter: 'tệ/quý', half_year: 'tệ/6 tháng', year: 'tệ/năm', two_year: 'tệ/2 năm', three_year: 'tệ/3 năm', times: 'tệ/lần' }
          }
        },
        form: {
          add_title: 'Thêm gói', edit_title: 'Chỉnh sửa gói', name: { label: 'Tên gói', placeholder: 'Nhập tên gói' },
          group: { label: 'Nhóm máy chủ', add: 'Thêm nhóm', placeholder: 'Chọn nhóm máy chủ' },
          transfer: { label: 'Lưu lượng', placeholder: 'Nhập giới hạn lưu lượng' }, speed: { label: 'Giới hạn tốc độ', placeholder: 'Nhập giới hạn tốc độ' },
          price: { title: 'Cài đặt giá', base_price: 'Giá cơ bản', clear: { button: 'Xóa', tooltip: 'Xóa tất cả giá' },
            period: { monthly: 'Hàng tháng', months: '{{count}} tháng' }, onetime_desc: 'Gói lưu lượng dùng một lần, không giới hạn thời gian',
            reset_desc: 'Gói đặt lại lưu lượng, có thể sử dụng nhiều lần' },
          device: { label: 'Giới hạn thiết bị', placeholder: 'Nhập giới hạn thiết bị', unit: 'thiết bị' },
          capacity: { label: 'Giới hạn số lượng', placeholder: 'Nhập giới hạn số lượng', unit: 'người dùng' },
          tags: { label: 'Thẻ', placeholder: 'Nhập thẻ và nhấn Enter để xác nhận' },
          reset_method: {
            label: 'Cách đặt lại lưu lượng', placeholder: 'Chọn cách đặt lại', description: 'Xác định cách đặt lại lưu lượng của gói',
            options: { follow_system: 'Theo cài đặt hệ thống', monthly_first: 'Ngày đầu mỗi tháng', monthly_reset: 'Ngày mua hàng tháng',
              no_reset: 'Không đặt lại', yearly_first: 'Ngày đầu mỗi năm', yearly_reset: 'Ngày mua hàng năm' }
          },
          content: {
            label: 'Mô tả gói', placeholder: 'Nhập mô tả gói', description: 'Hỗ trợ định dạng Markdown', preview: 'Xem trước',
            preview_button: { show: 'Hiện xem trước', hide: 'Ẩn xem trước' }, template: { button: 'Dùng mẫu', tooltip: 'Sử dụng mẫu mặc định' }
          },
          force_update: { label: 'Buộc cập nhật gói cho người dùng' },
          submit: { cancel: 'Hủy', submit: 'Gửi', submitting: 'Đang gửi...', success: { add: 'Thêm gói thành công', update: 'Cập nhật gói thành công' },
            error: { validation: 'Dữ liệu biểu mẫu không hợp lệ. Vui lòng kiểm tra và thử lại.' } }
        },
        page: { description: 'Thêm, xóa và chỉnh sửa các gói đăng ký.' }
      }
    },
    settings: {
      title: 'Cài đặt hệ thống', description: 'Quản lý cấu hình trang web, bảo mật, đăng ký, hoa hồng, nút, email và thông báo.',
      site: {
        title: 'Cài đặt trang web', description: 'Cấu hình thông tin cơ bản như tên, mô tả và đơn vị tiền tệ.',
        form: {
          siteName: { label: 'Tên trang web', placeholder: 'Nhập tên trang web', description: 'Tên dùng để hiển thị trên trang web.' },
          siteDescription: { label: 'Mô tả trang web', placeholder: 'Nhập mô tả trang web', description: 'Mô tả dùng để hiển thị trên trang web.' },
          siteUrl: { label: 'Địa chỉ trang web', placeholder: 'Nhập URL trang web, không có dấu / ở cuối', description: 'Địa chỉ mới nhất của trang web, dùng trong email và các nơi cần URL.' },
          forceHttps: { label: 'Buộc dùng HTTPS', description: 'Bật khi trang web không trực tiếp dùng HTTPS nhưng CDN hoặc proxy ngược buộc dùng HTTPS.' },
          logo: { label: 'Logo', placeholder: 'Nhập URL logo, không có dấu / ở cuối', description: 'Logo dùng để hiển thị trên trang web.' },
          subscribeUrl: { label: 'URL đăng ký', placeholder: 'Các địa chỉ đăng ký phân cách bằng dấu phẩy. Để trống sẽ dùng URL trang web.', description: 'Địa chỉ dùng cho đăng ký; để trống sẽ dùng URL trang web.' },
          tosUrl: { label: 'URL điều khoản sử dụng (TOS)', placeholder: 'Nhập URL điều khoản sử dụng, không có dấu / ở cuối', description: 'Liên kết đến điều khoản sử dụng.' },
          stopRegister: { label: 'Dừng đăng ký tài khoản mới', description: 'Khi bật, không ai có thể đăng ký tài khoản.' },
          ticketMustWaitReply: { label: 'Giới hạn gửi yêu cầu hỗ trợ liên tiếp', description: 'Khi bật, người dùng không thể gửi liên tiếp trong cùng yêu cầu trước khi quản trị viên trả lời.' },
          tryOut: { label: 'Dùng thử khi đăng ký', placeholder: 'Tắt', description: 'Chọn gói dùng thử; nếu chưa có lựa chọn, hãy thêm gói trong mục quản lý đăng ký.',
            duration: { label: 'Thời gian dùng thử', description: 'Thời gian dùng thử tính bằng giờ.' } },
          currency: { label: 'Đơn vị tiền tệ', placeholder: 'VND', description: 'Ví dụ: VND. Thay đổi không quy đổi số tiền; hãy kiểm tra cấu hình cổng thanh toán trước khi đổi.' },
          currencySymbol: { label: 'Ký hiệu tiền tệ', placeholder: 'đ', description: 'Ví dụ: ₫ hoặc đ. Thay đổi ký hiệu không tự định dạng hoặc quy đổi số tiền.' }
        }
      },
      safe: {
        title: 'Cài đặt bảo mật', description: 'Cấu hình xác minh đăng nhập, mật khẩu và các tùy chọn bảo mật.',
        form: {
          emailVerify: { label: 'Xác minh email', description: 'Khi bật, người dùng bắt buộc xác minh email.' },
          gmailLimit: { label: 'Chặn bí danh Gmail', description: 'Khi bật, không thể đăng ký bằng nhiều bí danh Gmail.' },
          safeMode: { label: 'Chế độ an toàn', description: 'Khi bật, các tên miền trỏ đến trang web ngoài URL trang web sẽ nhận lỗi 403.' },
          securePath: { label: 'Đường dẫn quản trị', description: 'Thay đổi đường dẫn này sẽ thay thế đường dẫn admin hiện tại.' },
          emailWhitelist: { label: 'Danh sách tên miền email cho phép', description: 'Khi bật, chỉ email có tên miền trong danh sách mới được đăng ký.',
            suffixes: { label: 'Tên miền email', placeholder: 'Nhập tên miền email, mỗi dòng một tên', description: 'Nhập các tên miền email được phép, mỗi dòng một tên.' } },
          captcha: {
            enable: { label: 'Bật CAPTCHA', description: 'Khi bật, người dùng phải xác minh CAPTCHA khi đăng ký.' },
            type: { label: 'Loại CAPTCHA', description: 'Chọn dịch vụ CAPTCHA.' },
            recaptcha: { key: { label: 'Khóa reCAPTCHA', placeholder: 'Nhập khóa reCAPTCHA', description: 'Nhập khóa reCAPTCHA.' },
              siteKey: { label: 'Khóa trang reCAPTCHA', placeholder: 'Nhập khóa trang reCAPTCHA', description: 'Nhập khóa trang reCAPTCHA.' } },
            recaptcha_v3: { secretKey: { label: 'Khóa bí mật reCAPTCHA v3', placeholder: 'Nhập khóa bí mật reCAPTCHA v3', description: 'Nhập khóa máy chủ reCAPTCHA v3.' },
              siteKey: { label: 'Khóa trang reCAPTCHA v3', placeholder: 'Nhập khóa trang reCAPTCHA v3', description: 'Nhập khóa trang reCAPTCHA v3.' },
              scoreThreshold: { label: 'Ngưỡng điểm', description: 'Ngưỡng xác minh từ 0 đến 1; điểm càng cao càng có khả năng là người thật.' } },
            turnstile: { secretKey: { label: 'Khóa bí mật Turnstile', placeholder: 'Nhập khóa bí mật Turnstile', description: 'Nhập khóa bí mật Cloudflare Turnstile.' },
              siteKey: { label: 'Khóa trang Turnstile', placeholder: 'Nhập khóa trang Turnstile', description: 'Nhập khóa trang Cloudflare Turnstile.' } }
          },
          registerLimit: {
            enable: { label: 'Giới hạn đăng ký theo IP', description: 'Khi bật, số lần đăng ký từ cùng một IP sẽ bị giới hạn.' },
            count: { label: 'Số lần đăng ký', placeholder: 'Nhập số lần đăng ký tối đa', description: 'Số lần đăng ký tối đa cho cùng một IP.' },
            expire: { label: 'Thời gian giới hạn', placeholder: 'Nhập thời gian giới hạn (phút)', description: 'Thời gian giới hạn đăng ký tính bằng phút.' }
          },
          passwordLimit: {
            enable: { label: 'Giới hạn số lần thử mật khẩu', description: 'Khi bật, số lần thử mật khẩu sẽ bị giới hạn.' },
            count: { label: 'Số lần thử', placeholder: 'Nhập số lần thử tối đa', description: 'Số lần thử mật khẩu tối đa.' },
            expire: { label: 'Thời gian khóa', placeholder: 'Nhập thời gian khóa (phút)', description: 'Thời gian khóa tài khoản tính bằng phút.' }
          }
        }
      },
      subscribe: {
        title: 'Cài đặt đăng ký', description: 'Quản lý liên kết đăng ký, tần suất cập nhật và thống kê lưu lượng.',
        plan_change_enable: { title: 'Cho phép người dùng đổi gói', description: 'Khi bật, người dùng có thể thay đổi gói đăng ký.' },
        reset_traffic_method: { title: 'Cách đặt lại lưu lượng', description: 'Cách đặt lại toàn hệ thống; mặc định là ngày 1 hằng tháng. Có thể đặt riêng cho từng gói.',
          options: { monthly_first: 'Ngày 1 hằng tháng', monthly_reset: 'Theo tháng', no_reset: 'Không đặt lại', yearly_first: 'Ngày 1 tháng 1 hằng năm', yearly_reset: 'Theo năm' } },
        surplus_enable: { title: 'Bật khấu trừ giá trị còn lại', description: 'Khi đổi gói, hệ thống sẽ khấu trừ giá trị gói cũ theo phương án trong tài liệu.' },
        new_order_event: { title: 'Sự kiện khi mua gói mới', description: 'Tác vụ được kích hoạt khi hoàn tất đơn mua mới.', options: { no_action: 'Không thực hiện', reset_traffic: 'Đặt lại lưu lượng người dùng' } },
        renew_order_event: { title: 'Sự kiện khi gia hạn gói', description: 'Tác vụ được kích hoạt khi hoàn tất gia hạn.', options: { no_action: 'Không thực hiện', reset_traffic: 'Đặt lại lưu lượng người dùng' } },
        change_order_event: { title: 'Sự kiện khi đổi gói', description: 'Tác vụ được kích hoạt khi hoàn tất thay đổi gói.', options: { no_action: 'Không thực hiện', reset_traffic: 'Đặt lại lưu lượng người dùng' } },
        subscribe_path: { title: 'Đường dẫn đăng ký', description: 'Thay đổi sẽ thay thế đường dẫn subscribe hiện tại.', current_format: 'Định dạng đường dẫn hiện tại: {path}/xxxxxxxxxx', restart_tip: 'Sau khi đổi đường dẫn đăng ký, có thể cần khởi động lại dịch vụ.' },
        show_info_to_server: { title: 'Hiển thị thông tin trong đăng ký', description: 'Khi bật, thông tin đăng ký sẽ được xuất cùng danh sách nút.' },
        show_protocol_to_server: { title: 'Hiển thị giao thức trong tên tuyến', description: 'Khi bật, tên tuyến đăng ký sẽ kèm tên giao thức (ví dụ: [Hy2] Hong Kong).' },
        saving: 'Đang lưu...',
        plan: {
          title: 'Gói đăng ký', add: 'Thêm gói', search: 'Tìm gói...', sort: { edit: 'Chỉnh sửa thứ tự', save: 'Lưu thứ tự' },
          columns: {
            show: 'Hiển thị', sell: 'Bán mới', renew: 'Gia hạn', renew_tooltip: 'Cho phép người đã mua gia hạn khi gói ngừng bán',
            name: 'Tên', stats: 'Thống kê', group: 'Nhóm quyền', price: 'Giá', actions: 'Thao tác', edit: 'Chỉnh sửa', delete: 'Xóa',
            delete_confirm: { title: 'Xác nhận xóa', description: 'Gói đăng ký sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?', success: 'Xóa thành công' },
            price_period: { monthly: 'Hàng tháng', quarterly: 'Hàng quý', half_yearly: '6 tháng', yearly: 'Hàng năm', two_yearly: '2 năm', three_yearly: '3 năm',
              onetime: 'Gói lưu lượng', reset_traffic: 'Gói đặt lại lưu lượng', unit: { month: 'tệ/tháng', quarter: 'tệ/quý', half_year: 'tệ/6 tháng', year: 'tệ/năm', two_year: 'tệ/2 năm', three_year: 'tệ/3 năm', times: 'tệ/lần' } }
          },
          form: {
            add_title: 'Thêm gói', edit_title: 'Chỉnh sửa gói', name: { label: 'Tên gói', placeholder: 'Nhập tên gói' },
            group: { label: 'Nhóm quyền', placeholder: 'Chọn nhóm quyền', add: 'Thêm nhóm quyền' },
            transfer: { label: 'Lưu lượng', placeholder: 'Nhập mức lưu lượng' }, speed: { label: 'Giới hạn tốc độ', placeholder: 'Nhập giới hạn tốc độ' },
            price: { title: 'Cài đặt giá bán', base_price: 'Giá cơ bản hàng tháng', clear: { button: 'Xóa giá', tooltip: 'Xóa giá của tất cả chu kỳ' } },
            device: { label: 'Giới hạn thiết bị', placeholder: 'Để trống nếu không giới hạn', unit: 'thiết bị' },
            capacity: { label: 'Giới hạn số lượng', placeholder: 'Để trống nếu không giới hạn', unit: 'người dùng' },
            reset_method: { label: 'Cách đặt lại lưu lượng', placeholder: 'Chọn cách đặt lại lưu lượng', description: 'Cách đặt lại ảnh hưởng đến việc tính lưu lượng của người dùng.',
              options: { follow_system: 'Theo cài đặt hệ thống', monthly_first: 'Ngày 1 hằng tháng', monthly_reset: 'Theo tháng', no_reset: 'Không đặt lại', yearly_first: 'Ngày 1 tháng 1 hằng năm', yearly_reset: 'Theo năm' } },
            content: { label: 'Mô tả gói', placeholder: 'Viết mô tả gói tại đây...', description: 'Hỗ trợ Markdown như tiêu đề, danh sách, chữ đậm và chữ nghiêng.',
              preview: 'Xem trước', preview_button: { show: 'Hiện xem trước', hide: 'Ẩn xem trước' }, template: { button: 'Dùng mẫu', tooltip: 'Sử dụng mẫu mô tả gói có sẵn' } },
            force_update: { label: 'Buộc cập nhật gói cho người dùng' },
            submit: { submitting: 'Đang gửi...', submit: 'Gửi', cancel: 'Hủy', success: { add: 'Thêm gói thành công', update: 'Cập nhật gói thành công' } }
          },
          page: { description: 'Thêm, xóa và chỉnh sửa các gói đăng ký.' }
        }
      },
      email: {
        title: 'Cài đặt email', description: 'Cấu hình dịch vụ gửi email xác minh, đặt lại mật khẩu và thông báo qua SMTP.', tab_settings: 'Cài đặt cơ bản', tab_templates: 'Quản lý mẫu',
        email_host: { title: 'Máy chủ SMTP', description: 'Địa chỉ máy chủ SMTP, ví dụ: smtp.gmail.com' },
        email_port: { title: 'Cổng SMTP', description: 'Cổng SMTP thường dùng: 25, 465, 587' },
        email_username: { title: 'Tên đăng nhập SMTP', description: 'Tên đăng nhập xác thực SMTP.' },
        email_password: { title: 'Mật khẩu SMTP', description: 'Mật khẩu xác thực SMTP hoặc mật khẩu ứng dụng.' },
        email_encryption: { title: 'Cách mã hóa', description: 'Cách mã hóa email.', none: 'Không' },
        email_from: { title: 'Địa chỉ người gửi', description: 'Địa chỉ email người gửi.' },
        email_from_name: { title: 'Tên người gửi', description: 'Tên hiển thị của người gửi.' },
        email_template: { title: 'Mẫu email', description: 'Xem tài liệu để tùy chỉnh mẫu email.', placeholder: 'Chọn mẫu email' },
        remind_mail: { title: 'Email nhắc nhở', description: 'Khi bật, người dùng nhận email khi gói sắp hết hạn hoặc lưu lượng sắp hết.' },
        test: { title: 'Gửi email thử', sending: 'Đang gửi...', description: 'Gửi email thử để kiểm tra cấu hình.', success: 'Gửi email thử thành công', error: 'Gửi email thử thất bại' }
      },
      telegram: {
        title: 'Cài đặt Telegram', description: 'Cấu hình bot Telegram cho thông báo, liên kết tài khoản và lệnh.',
        bot_token: { title: 'Token bot', description: 'Nhập token nhận từ BotFather.' },
        webhook_url: { title: 'URL cơ sở webhook', description: 'Chỉ nhập địa chỉ cơ sở; hệ thống tự thêm đường dẫn webhook Telegram. Để trống sẽ dùng URL trang web.', docs: 'Xem tài liệu webhook Telegram' },
        webhook: { title: 'Thiết lập webhook', description: 'Thiết lập webhook của bot; nếu không thiết lập sẽ không nhận được thông báo Telegram.', button: 'Thiết lập', setting: 'Đang thiết lập...', success: 'Thiết lập webhook thành công',
          target_default: 'Đang dùng URL trang web làm địa chỉ cơ sở webhook.', target_custom: 'Đang dùng địa chỉ cơ sở webhook tùy chỉnh: {{url}}',
          debug: { title: 'Thông tin gỡ lỗi webhook', success: 'Trạng thái thành công', url: 'Địa chỉ webhook', baseUrl: 'Địa chỉ cơ sở' } },
        bot_enable: { title: 'Bật hướng dẫn liên kết Telegram', description: 'Hiển thị hướng dẫn liên kết tài khoản Telegram ở giao diện người dùng để nhận thông báo.' },
        discuss_link: { title: 'Liên kết nhóm', description: 'Liên kết được hiển thị ở giao diện người dùng hoặc tại những nơi cần thiết.' }
      },
      app: {
        title: 'Cài đặt ứng dụng', description: 'Quản lý API, phiên bản và các cài đặt ứng dụng.', common: { placeholder: 'Vui lòng nhập' },
        windows: { version: { title: 'Phiên bản Windows', description: 'Số phiên bản hiện tại của ứng dụng Windows.' }, download: { title: 'Địa chỉ tải Windows', description: 'Liên kết tải ứng dụng Windows.' } },
        macos: { version: { title: 'Phiên bản macOS', description: 'Số phiên bản hiện tại của ứng dụng macOS.' }, download: { title: 'Địa chỉ tải macOS', description: 'Liên kết tải ứng dụng macOS.' } },
        android: { version: { title: 'Phiên bản Android', description: 'Số phiên bản hiện tại của ứng dụng Android.' }, download: { title: 'Địa chỉ tải Android', description: 'Liên kết tải ứng dụng Android.' } }
      },
      common: { saving: 'Đang lưu...', save_success: 'Đã tự động lưu', placeholder: 'Vui lòng nhập', autoSaved: 'Đã tự động lưu' },
      invite: {
        title: 'Cài đặt giới thiệu và hoa hồng', description: 'Cấu hình đăng ký qua giới thiệu và hoa hồng.',
        invite_force: { title: 'Bắt buộc có lời mời', description: 'Khi bật, chỉ người được mời mới có thể đăng ký.' },
        invite_commission: { title: 'Tỷ lệ hoa hồng giới thiệu', description: 'Tỷ lệ mặc định toàn hệ thống; có thể đặt riêng trong quản lý người dùng.', placeholder: 'Nhập tỷ lệ hoa hồng' },
        invite_gen_limit: { title: 'Số mã mời tối đa mỗi người dùng', description: 'Giới hạn số mã mời người dùng có thể tạo.', placeholder: 'Nhập giới hạn' },
        invite_never_expire: { title: 'Mã mời không hết hiệu lực', description: 'Khi bật, mã mời không mất hiệu lực sau khi dùng; nếu không sẽ mất hiệu lực sau khi dùng.' },
        commission_first_time: { title: 'Chỉ trả hoa hồng lần đầu', description: 'Khi bật, hoa hồng chỉ phát sinh khi người được mời thanh toán lần đầu; có thể đặt riêng cho từng người dùng.' },
        commission_auto_check: { title: 'Tự động xác nhận hoa hồng', description: 'Khi bật, hoa hồng được xác nhận tự động sau 3 ngày kể từ khi đơn hàng hoàn tất.' },
        commission_withdraw_limit: { title: 'Ngưỡng rút tiền (nhân dân tệ)', description: 'Yêu cầu rút dưới ngưỡng này sẽ không được gửi.', placeholder: 'Nhập ngưỡng rút tiền' },
        commission_withdraw_method: { title: 'Phương thức rút tiền', description: 'Các phương thức được hỗ trợ, phân cách bằng dấu phẩy.', placeholder: 'Nhập các phương thức, phân cách bằng dấu phẩy' },
        withdraw_close: { title: 'Tắt rút tiền', description: 'Khi tắt rút tiền, người dùng không thể yêu cầu rút và hoa hồng được chuyển trực tiếp vào số dư.' },
        commission_distribution: { title: 'Phân phối ba cấp', description: 'Hoa hồng được chia theo ba tỷ lệ đã đặt; tổng ba tỷ lệ không được vượt quá 100%.', l1: 'Tỷ lệ người giới thiệu cấp 1', l2: 'Tỷ lệ người giới thiệu cấp 2', l3: 'Tỷ lệ người giới thiệu cấp 3', placeholder: 'Nhập tỷ lệ, ví dụ: 50' }, saving: 'Đang lưu...'
      },
      server: {
        title: 'Cấu hình nút', description: 'Cấu hình giao tiếp và đồng bộ giữa nút với hệ thống.',
        server_token: { title: 'Khóa giao tiếp', description: 'Khóa giao tiếp giữa Xboard và nút để bảo vệ dữ liệu.', placeholder: 'Nhập khóa giao tiếp', generate_tooltip: 'Tạo khóa giao tiếp ngẫu nhiên' },
        server_pull_interval: { title: 'Khoảng thời gian nút lấy dữ liệu', description: 'Khoảng thời gian giữa các lần nút lấy dữ liệu từ bảng điều khiển.', placeholder: 'Nhập khoảng thời gian lấy dữ liệu' },
        server_push_interval: { title: 'Khoảng thời gian nút gửi dữ liệu', description: 'Khoảng thời gian giữa các lần nút gửi dữ liệu đến bảng điều khiển.', placeholder: 'Nhập khoảng thời gian gửi dữ liệu' },
        device_limit_mode: { title: 'Chế độ giới hạn thiết bị', description: 'Ở chế độ linh hoạt, nhiều nút dùng cùng một IP chỉ tính là một thiết bị.', strict: 'Nghiêm ngặt', relaxed: 'Linh hoạt', placeholder: 'Chọn chế độ giới hạn thiết bị' },
        server_ws_enable: { title: 'Bật giao tiếp WebSocket', description: 'Nút giao tiếp thời gian thực với bảng điều khiển qua WebSocket.', supported_clients: 'Phần mềm nút hiện hỗ trợ WebSocket: Xboard Node' },
        server_ws_url: { title: 'Địa chỉ WebSocket', description: 'Địa chỉ WebSocket để nút kết nối; để trống sẽ dùng URL trang web.', placeholder: 'Để trống để dùng URL trang web' },
        saving: 'Đang lưu...', manage: { title: 'Quản lý nút', description: 'Thêm, xóa và chỉnh sửa các nút.' }
      },
      subscribe_template: {
        title: 'Mẫu đăng ký', description: 'Cấu hình mẫu đăng ký cho từng ứng dụng khách.',
        singbox: { title: 'Mẫu Sing-box', description: 'Cấu hình định dạng mẫu đăng ký Sing-box.' }, clash: { title: 'Mẫu Clash', description: 'Cấu hình định dạng mẫu đăng ký Clash.' },
        clashmeta: { title: 'Mẫu Clash Meta', description: 'Cấu hình định dạng mẫu đăng ký Clash Meta.' }, stash: { title: 'Mẫu Stash', description: 'Cấu hình định dạng mẫu đăng ký Stash.' },
        surge: { title: 'Mẫu cấu hình Surge', description: 'Cấu hình mẫu đăng ký Surge.' }, surfboard: { title: 'Mẫu cấu hình Surfboard', description: 'Cấu hình mẫu đăng ký Surfboard.' }
      },
      email_template: {
        title: 'Mẫu email', description: 'Tùy chỉnh mẫu nội dung email hệ thống gửi.', customized: 'Đã tùy chỉnh', subject: 'Chủ đề email',
        subject_placeholder: 'Nhập chủ đề email, hỗ trợ biến như {{name}}', content: 'Nội dung mẫu (HTML)', preview: 'Xem trước trực tiếp',
        override_hint: 'Lưu thay đổi sẽ ghi đè mẫu mặc định của hệ thống. Chọn Khôi phục mặc định để dùng lại mẫu mặc định của giao diện hiện tại.',
        placeholders: 'Các biến có thể dùng', var_name: 'Biến', var_desc: 'Mô tả', var_sample: 'Giá trị mẫu', required: 'Bắt buộc', insert: 'Chèn',
        placeholder_hint: '* đánh dấu biến bắt buộc; nhấn để chèn vào cuối nội dung', click_to_insert: 'Nhấn để chèn', save: 'Lưu', save_success: 'Lưu mẫu thành công',
        save_before_test: 'Vui lòng lưu thay đổi trước khi gửi thử', send_test: 'Gửi thử', test_dialog_title: 'Gửi email thử',
        test_dialog_description: 'Nhập email người nhận; để trống sẽ gửi đến email quản trị viên hiện tại.', test_email_placeholder: 'Email người nhận (để trống dùng tài khoản hiện tại)',
        sending: 'Đang gửi...', test_success: 'Đã gửi email thử', reset: 'Khôi phục mặc định', reset_title: 'Khôi phục mẫu mặc định',
        reset_description: 'Khôi phục nội dung mặc định? Nội dung tùy chỉnh sẽ bị xóa.', reset_confirm: 'Xác nhận khôi phục', reset_success: 'Đã khôi phục mẫu mặc định',
        unsaved: 'Có thay đổi chưa lưu', discard_title: 'Thay đổi chưa lưu', discard_description: 'Mẫu hiện tại có thay đổi chưa lưu; chuyển thẻ sẽ làm mất các thay đổi này.', discard_confirm: 'Bỏ thay đổi', cancel: 'Hủy'
      }
    },
    notice: {
      title: 'Quản lý thông báo', description: 'Thêm, xóa và chỉnh sửa thông báo.',
      table: {
        columns: { show: 'Trạng thái hiển thị', title: 'Tiêu đề', actions: 'Thao tác' },
        toolbar: { search: 'Tìm tiêu đề thông báo...', reset: 'Đặt lại', sort: { edit: 'Chỉnh sửa thứ tự', save: 'Lưu thứ tự' } },
        actions: { edit: 'Chỉnh sửa', delete: { title: 'Xác nhận xóa', description: 'Xóa thông báo này? Không thể hoàn tác.', success: 'Xóa thành công' } }
      },
      form: {
        add: { title: 'Thêm thông báo', button: 'Thêm thông báo' }, edit: { title: 'Chỉnh sửa thông báo' },
        fields: { title: { label: 'Tiêu đề', placeholder: 'Nhập tiêu đề thông báo' }, content: { label: 'Nội dung thông báo' },
          img_url: { label: 'Ảnh nền thông báo', placeholder: 'Nhập URL ảnh nền' }, show: { label: 'Hiển thị' },
          tags: { label: 'Thẻ nút', placeholder: 'Nhập rồi nhấn Enter để thêm thẻ' } },
        buttons: { cancel: 'Hủy', submit: 'Gửi', success: 'Gửi thành công' }
      }
    },
    group: {
      title: 'Quản lý nhóm quyền', description: 'Thêm, xóa và chỉnh sửa các nhóm quyền.',
      columns: { id: 'ID nhóm', name: 'Tên nhóm', usersCount: 'Số người dùng', serverCount: 'Số nút', actions: 'Thao tác' },
      form: { add: 'Thêm nhóm quyền', edit: 'Chỉnh sửa nhóm quyền', create: 'Tạo nhóm quyền', update: 'Cập nhật', name: 'Tên nhóm',
        namePlaceholder: 'Nhập tên nhóm quyền', nameDescription: 'Tên nhóm dùng để phân biệt các nhóm người dùng.', cancel: 'Hủy',
        editDescription: 'Thay đổi thông tin nhóm quyền; cập nhật có hiệu lực ngay.', createDescription: 'Tạo nhóm để phân quyền cho người dùng.' },
      toolbar: { searchPlaceholder: 'Tìm nhóm quyền...', reset: 'Đặt lại' },
      messages: { deleteConfirm: 'Xác nhận xóa', deleteDescription: 'Nhóm quyền sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?',
        deleteButton: 'Xóa', createSuccess: 'Tạo thành công', updateSuccess: 'Cập nhật thành công',
        nameValidation: { min: 'Tên nhóm phải có ít nhất 2 ký tự', max: 'Tên nhóm không được dài quá 50 ký tự',
          pattern: 'Tên nhóm chỉ được chứa chữ cái, chữ số, chữ Trung Quốc, dấu gạch dưới và dấu gạch ngang' } }
    },
    traffic: { trafficRecord: { title: 'Lịch sử sử dụng lưu lượng', time: 'Thời gian', upload: 'Tải lên', download: 'Tải xuống', rate: 'Hệ số',
      total: 'Tổng cộng', noRecords: 'Không có dữ liệu', perPage: 'Mỗi trang', records: 'bản ghi', page: 'Trang {{current}} / {{total}}', multiplier: '{{value}}x' } },
    payment: {
      title: 'Cấu hình thanh toán', description: 'Cấu hình các phương thức thanh toán như Alipay và WeChat Pay.',
      table: {
        columns: { enable: 'Bật', name: 'Tên hiển thị', payment: 'Cổng thanh toán', notify_url: 'Địa chỉ thông báo',
          notify_url_tooltip: 'Cổng thanh toán sẽ gửi thông báo đến địa chỉ này; hãy cho phép truy cập qua tường lửa.', actions: 'Thao tác' },
        actions: { edit: 'Chỉnh sửa', delete: { title: 'Xác nhận xóa', description: 'Xóa phương thức thanh toán này? Không thể hoàn tác.', success: 'Xóa thành công' } },
        toolbar: { search: 'Tìm phương thức thanh toán...', reset: 'Đặt lại', sort: { hint: 'Kéo để sắp xếp, sau đó nhấn lưu', save: 'Lưu thứ tự', edit: 'Chỉnh sửa thứ tự' } }
      },
      form: {
        add: { button: 'Thêm phương thức thanh toán', title: 'Thêm phương thức thanh toán' }, edit: { title: 'Chỉnh sửa phương thức thanh toán' },
        fields: {
          name: { label: 'Tên hiển thị', placeholder: 'Nhập tên phương thức thanh toán', description: 'Dùng để hiển thị cho người dùng' },
          icon: { label: 'URL biểu tượng', description: 'Địa chỉ biểu tượng hiển thị cho người dùng' },
          notify_domain: { label: 'Tên miền thông báo', description: 'Thông báo từ cổng thanh toán sẽ được gửi đến tên miền này' },
          handling_fee_percent: { label: 'Phí theo tỷ lệ (%)' }, handling_fee_fixed: { label: 'Phí cố định' },
          payment: { label: 'Cổng thanh toán', placeholder: 'Chọn cổng thanh toán', description: 'Chọn cổng thanh toán sẽ sử dụng' }
        },
        validation: { name: { min: 'Tên phải có ít nhất 2 ký tự', max: 'Tên không được dài quá 30 ký tự' },
          notify_domain: { url: 'Vui lòng nhập URL hợp lệ' }, payment: { required: 'Vui lòng chọn cổng thanh toán' } },
        buttons: { cancel: 'Hủy', submit: 'Gửi' }, sections: { payment_config: 'Cấu hình thanh toán' }, messages: { success: 'Lưu thành công' }
      }
    },
    coupon: {
      title: 'Quản lý mã giảm giá', description: 'Thêm, xem và xóa mã giảm giá.',
      table: {
        columns: { show: 'Bật', name: 'Tên mã giảm giá', type: 'Loại', code: 'Mã', limitUse: 'Số lần còn lại', limitUseWithUser: 'Số lần/người dùng', validity: 'Hiệu lực', actions: 'Thao tác' },
        validity: { expired: 'Đã hết hạn {{days}} ngày', notStarted: 'Bắt đầu sau {{days}} ngày', remaining: 'Còn {{days}} ngày', startTime: 'Thời gian bắt đầu', endTime: 'Thời gian kết thúc', unlimited: 'Không giới hạn số lần', noLimit: 'Không giới hạn' },
        actions: { edit: 'Chỉnh sửa', delete: 'Xóa', deleteConfirm: { title: 'Xác nhận xóa', description: 'Mã giảm giá sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?', confirmText: 'Xóa' } },
        toolbar: { search: 'Tìm mã giảm giá...', type: 'Loại', reset: 'Đặt lại', types: { '1': 'Giảm theo số tiền', '2': 'Giảm theo tỷ lệ' } }
      },
      form: {
        add: 'Thêm mã giảm giá', edit: 'Chỉnh sửa mã giảm giá', name: { label: 'Tên mã giảm giá', placeholder: 'Nhập tên mã giảm giá', required: 'Vui lòng nhập tên mã giảm giá' },
        type: { label: 'Loại và giá trị giảm giá', placeholder: 'Loại giảm giá' }, value: { placeholder: 'Nhập giá trị' },
        validity: { label: 'Thời hạn mã giảm giá', to: 'đến', endTimeError: 'Thời gian kết thúc phải sau thời gian bắt đầu' },
        limitUse: { label: 'Số lần sử dụng tối đa', placeholder: 'Để trống nếu không giới hạn', description: 'Giới hạn tổng số lần sử dụng; để trống nếu không giới hạn.' },
        limitUseWithUser: { label: 'Số lần sử dụng mỗi người dùng', placeholder: 'Để trống nếu không giới hạn', description: 'Giới hạn số lần mỗi người dùng có thể sử dụng; để trống nếu không giới hạn.' },
        limitPeriod: { label: 'Giới hạn chu kỳ', placeholder: 'Để trống nếu không giới hạn chu kỳ', description: 'Chọn chu kỳ đăng ký được áp dụng; để trống nếu không giới hạn.', empty: 'Không tìm thấy chu kỳ phù hợp' },
        limitPlan: { label: 'Giới hạn gói đăng ký', placeholder: 'Để trống nếu không giới hạn gói', description: 'Chọn gói đăng ký được áp dụng; để trống nếu không giới hạn.', empty: 'Không tìm thấy gói phù hợp' },
        code: { label: 'Mã tùy chỉnh', placeholder: 'Để trống để tự động tạo mã', description: 'Nhập mã tùy chỉnh hoặc để trống để hệ thống tự tạo.' },
        generateCount: { label: 'Số lượng tạo hàng loạt', placeholder: 'Để trống để tạo một mã', description: 'Tạo nhiều mã giảm giá; để trống để tạo một mã.' },
        submit: { saving: 'Đang lưu...', save: 'Lưu' }, error: { saveFailed: 'Lưu mã giảm giá thất bại' },
        timeRange: { quickSet: 'Thiết lập nhanh', presets: { '1week': '1 tuần', '2weeks': '2 tuần', '1month': '1 tháng', '3months': '3 tháng', '6months': '6 tháng', '1year': '1 năm' } }
      },
      period: { monthly: 'Tháng', quarterly: 'Quý', half_yearly: '6 tháng', yearly: 'Năm', two_yearly: '2 năm', three_yearly: '3 năm', onetime: 'Một lần', reset_traffic: 'Đặt lại lưu lượng' }
    },
    knowledge: {
      title: 'Quản lý bài viết', description: 'Thêm, xóa và chỉnh sửa các bài viết trong cơ sở kiến thức.',
      columns: { status: 'Trạng thái', title: 'Tiêu đề', category: 'Danh mục', actions: 'Thao tác' },
      form: { add: 'Thêm bài viết', edit: 'Chỉnh sửa bài viết', title: 'Tiêu đề', titlePlaceholder: 'Nhập tiêu đề bài viết', category: 'Danh mục',
        categoryPlaceholder: 'Nhập danh mục để tự động phân loại', language: 'Ngôn ngữ', languagePlaceholder: 'Chọn ngôn ngữ', content: 'Nội dung',
        show: 'Hiển thị', cancel: 'Hủy', submit: 'Gửi' },
      messages: { deleteConfirm: 'Xác nhận xóa', deleteDescription: 'Bài viết sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?',
        deleteButton: 'Xóa', operationSuccess: 'Thao tác thành công' },
      toolbar: { searchPlaceholder: 'Tìm bài viết...', reset: 'Đặt lại', sortModeHint: 'Kéo để sắp xếp bài viết, sau đó nhấn lưu', editSort: 'Chỉnh sửa thứ tự', saveSort: 'Lưu thứ tự' }
    },
    machine: {
      title: 'Quản lý máy chủ', description: 'Xem tình trạng, tải và các nút trên máy chủ; thực hiện nhanh các thao tác quản trị nút.',
      columns: { name: 'Tên máy chủ', status: 'Trạng thái', nodes: 'Số nút', nodesHosted: 'Nút được quản lý', nodesIdle: 'Chưa có nút', load: 'Tải', lastSeen: 'Nhịp kết nối cuối', actions: 'Thao tác',
        online: 'Trực tuyến', offline: 'Ngoại tuyến', inactive: 'Đã tắt', noData: 'Chưa có dữ liệu tải', memory: 'Bộ nhớ', disk: 'Ổ đĩa', never: 'Chưa báo cáo', lastReport: 'Báo cáo tải' },
      toolbar: { search: 'Tìm tên, ghi chú hoặc SID máy chủ...', status: 'Trạng thái', nodes: 'Nút', with_nodes: 'Có nút', idle_nodes: 'Máy chủ chưa có nút', high_load: 'Tải cao', online_ratio: 'Trực tuyến', high_load_count: 'Tải cao',
        tip: 'Xem tập trung trạng thái trực tuyến, số nút và mức sử dụng tài nguyên của máy chủ.', reset: 'Đặt lại' },
      overview: { total: 'Tổng số máy chủ', total_hint: 'Đang quản lý {{count}} nút', online: 'Máy chủ trực tuyến', online_hint: 'Nhịp kết nối bình thường trong 5 phút qua',
        offline: 'Ngoại tuyến/mất kết nối', offline_hint: 'Cần kiểm tra nhịp kết nối hoặc chương trình nút', high_load: 'Tải cao', high_load_hint: 'CPU, bộ nhớ hoặc ổ đĩa gần ngưỡng',
        nodes_suffix: 'nút', attention: 'Cần chú ý', stable: 'Ổn định', needs_review: 'Nên kiểm tra', normal: 'Bình thường' },
      form: { add: 'Thêm máy chủ', create: 'Tạo máy chủ', edit: 'Chỉnh sửa máy chủ', createDescription: 'Tạo bản ghi máy chủ khi muốn một máy chủ quản lý nhiều nút.',
        editDescription: 'Thay đổi tên, ghi chú hoặc trạng thái máy chủ.', name: 'Tên máy chủ', nameError: 'Vui lòng nhập tên máy chủ', notes: 'Ghi chú', notesPlaceholder: 'Ghi chú không bắt buộc về máy chủ này',
        isActive: 'Bật máy chủ', isActiveDescription: 'Khi tắt, xboard-node sẽ không còn sử dụng máy chủ này.', cancel: 'Hủy', submit: 'Gửi', update: 'Cập nhật' },
      token: { title: 'Token máy chủ', description: 'Token dùng để xboard-node xác thực với bảng điều khiển; hãy giữ bí mật.', show: 'Xem token', hide: 'Ẩn token', reset: 'Đặt lại token',
        resetConfirm: 'Xác nhận đặt lại token?', resetDescription: 'Token cũ sẽ hết hiệu lực ngay; cần cấu hình lại xboard-node với token mới.', copy: 'Sao chép', copied: 'Đã sao chép token vào bộ nhớ tạm',
        copiedInline: 'Đã sao chép!', copyFailed: 'Sao chép thất bại, vui lòng sao chép thủ công', autoHide: 'Tự ẩn sau {{time}}', resetSuccess: 'Đã đặt lại token', createdHint: 'Token đã được tạo; có thể xem sau trong chi tiết máy chủ.' },
      install: { title: 'Cài đặt xboard-node', description: 'Chạy lệnh này trên máy chủ đích để cài xboard-node ở machine mode và kết nối với bản ghi máy chủ hiện tại.',
        copy: 'Sao chép lệnh cài đặt', copied: 'Đã sao chép lệnh cài đặt', copiedInline: 'Đã sao chép!', copyFailed: 'Sao chép thất bại', loading: 'Đang tạo lệnh...',
        hint: 'Cần quyền root hoặc sudo; máy chủ đích phải chạy Linux có hỗ trợ systemd.' },
      detail: { title: 'Chi tiết máy chủ', info: 'Thông tin máy chủ', associatedNodes: 'Các nút liên kết', noNodes: 'Chưa có nút liên kết.', nodeName: 'Tên', nodeType: 'Loại', nodeHost: 'Địa chỉ', nodePort: 'Cổng',
        nodeShow: 'Hiển thị', nodeEnabled: 'Đã kích hoạt', loadTrend: 'Xu hướng tải', networkTrend: 'Tốc độ mạng', noHistory: 'Chưa có lịch sử tải', openNodeManage: 'Đi đến quản lý nút',
        addNodeToServer: 'Thêm nút vào máy chủ này', nodeCount: '{{count}} nút', nodeEnabledCount: '{{count}} nút đã kích hoạt', toggleEnabledError: 'Thay đổi trạng thái nút thất bại',
        bindExistingButton: 'Liên kết nút hiện có', bindExistingTitle: 'Liên kết nút hiện có', bindExistingDescription: 'Chọn nút liên kết với “{{name}}”',
        bindSearchPlaceholder: 'Tìm tên, địa chỉ hoặc loại nút...', noUnboundNodes: 'Không có nút chưa liên kết', noSearchResults: 'Không tìm thấy nút phù hợp', selectAll: 'Chọn tất cả ({{count}} nút)',
        selectedCount: 'Đã chọn {{count}} nút', bindConfirm: 'Liên kết {{count}} nút', binding: 'Đang liên kết...', bindSuccess: 'Đã liên kết {{count}} nút với “{{name}}”', bindFailed: 'Liên kết thất bại',
        unbindNode: 'Hủy liên kết', unbindSuccess: 'Đã hủy liên kết “{{name}}”', unbindFailed: 'Hủy liên kết thất bại', cancel: 'Hủy' },
      messages: { createSuccess: 'Tạo máy chủ thành công', updateSuccess: 'Cập nhật máy chủ thành công', deleteConfirm: 'Xác nhận xóa máy chủ?',
        deleteDescription: 'Các nút liên kết sẽ tự động được hủy liên kết, không bị xóa. Không thể hoàn tác thao tác này.', deleteButton: 'Xóa', deleteSuccess: 'Xóa máy chủ thành công',
        deleteFailed: 'Xóa máy chủ thất bại', saveFailed: 'Lưu máy chủ thất bại', tokenFetchFailed: 'Lấy token thất bại', tokenResetFailed: 'Đặt lại token thất bại' },
      nodeForm: { machineId: 'Liên kết máy chủ', machineIdPlaceholder: 'Chọn máy chủ (không bắt buộc)', machineIdNone: 'Triển khai độc lập', enabled: 'Kích hoạt trên máy chủ', enabledDescription: 'Nút có được bật chạy trên máy chủ đã chọn hay không.' }
    },
    server: {
      manage: { title: 'Quản lý nút', description: 'Thêm, xóa và chỉnh sửa các nút.', filtered_by_server: 'Đang xem nút của máy chủ {{server}} (SID:{{id}})',
        filtered_by_server_description: 'Khi thêm nút ở đây, có thể dùng máy chủ hiện tại làm đích triển khai.', add_node_to_server: 'Thêm nút vào máy chủ này', clear_server_filter: 'Xóa bộ lọc máy chủ' },
      columns: {
        sort: 'Thứ tự', nodeId: 'ID nút', show: 'Hiển thị', node: 'Nút', address: 'Địa chỉ', onlineUsers: { title: 'Số người trực tuyến', tooltip: 'Số người trực tuyến phụ thuộc tần suất báo cáo của máy chủ.' },
        rate: { title: 'Hệ số', tooltip: 'Hệ số tính lưu lượng' }, traffic: { title: 'Lưu lượng sử dụng', tooltip: 'Lưu lượng đã sử dụng và giới hạn của nút', total: 'Tổng lưu lượng', used: 'Đã dùng', percentage: 'Tỷ lệ sử dụng' },
        groups: { title: 'Nhóm quyền', tooltip: 'Các nhóm quyền có thể đăng ký nút này' },
        loadStatus: { title: 'Tình trạng tải', tooltip: 'Mức sử dụng tài nguyên máy chủ', noData: 'Không có dữ liệu', details: 'Chi tiết tải hệ thống', cpu: 'Mức dùng CPU', memory: 'Bộ nhớ đã dùng', swap: 'Bộ nhớ hoán đổi', disk: 'Ổ đĩa đã dùng', lastUpdate: 'Cập nhật cuối',
          metrics: { title: 'Chỉ số hoạt động', uptime: 'Thời gian hoạt động', conns: 'Kết nối hiện tại/tổng', speed: 'Tốc độ hiện tại', api: 'Trạng thái API', kernel: 'Trạng thái kernel', gc: 'Thời gian tạm dừng GC', limit: 'Người dùng bị giới hạn tốc độ', ws: 'WebSocket', goroutines: 'Goroutine', load: 'Tải hệ thống', users: 'Người dùng trực tuyến' } },
        customId: 'ID tùy chỉnh', originalId: 'ID gốc', type: 'Loại', actions: 'Thao tác', copyAddress: 'Sao chép địa chỉ kết nối', internalPort: 'Cổng nội bộ',
        deployment: { title: 'Cách triển khai', tooltip: 'Xem và thay đổi việc nút triển khai độc lập hoặc được máy chủ quản lý.', standalone: 'Triển khai độc lập', standalone_row_hint: 'Chưa liên kết máy chủ',
          standalone_description: 'Nút triển khai độc lập không phụ thuộc máy chủ quản lý.', online: 'Máy chủ trực tuyến', offline: 'Máy chủ ngoại tuyến', inactive: 'Máy chủ chưa kích hoạt', disabled: 'Nút đã tắt',
          enabled: 'Bật trên máy chủ', enabled_description: 'Chỉ các nút được bật mới được máy chủ đã chọn khởi chạy và đồng bộ.', enabled_standalone_description: 'Nút triển khai độc lập không cần đặt trạng thái bật trên máy chủ.',
          bind_success: 'Đã chuyển sang máy chủ {{server}}', standalone_success: 'Đã chuyển sang triển khai độc lập', update_success: 'Đã cập nhật trạng thái triển khai', update_error: 'Cập nhật trạng thái triển khai thất bại' },
        status: { '0': 'Chưa chạy', '1': 'Không có người dùng hoặc bất thường', '2': 'Hoạt động bình thường' }, childNode: 'Nút con',
        actions_dropdown: { edit: 'Chỉnh sửa', copy: 'Sao chép', reset_traffic: { title: 'Xác nhận đặt lại lưu lượng', description: 'Thao tác này sẽ đặt lưu lượng tải lên và tải xuống của nút về 0 và bỏ trạng thái vô hiệu hóa. Tiếp tục?', confirm: 'Đặt lại lưu lượng' },
          reset_traffic_success: 'Đặt lại lưu lượng thành công', delete: { title: 'Xác nhận xóa', description: 'Nút sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?', confirm: 'Xóa' }, copy_success: 'Sao chép thành công', delete_success: 'Xóa thành công' }
      },
      toolbar: { search: 'Tìm nút...', type: 'Loại', server: 'Máy chủ', server_search: 'Tìm máy chủ...', server_empty: 'Không tìm thấy máy chủ', reset: 'Đặt lại', actions: 'Thao tác',
        sort: { tip: 'Kéo nút để sắp xếp, sau đó nhấn lưu', edit: 'Chỉnh sửa thứ tự', save: 'Lưu thứ tự', success: 'Lưu thứ tự thành công' },
        batch_delete: { menu: 'Xóa nút', button: 'Xóa {{count}} mục', title: 'Xác nhận xóa hàng loạt', description: 'Xóa {{count}} nút đã chọn? Không thể hoàn tác.', confirm: 'Xác nhận xóa' },
        batch_delete_success: 'Đã xóa {{count}} nút', batch_delete_error: 'Xóa hàng loạt thất bại', batch_show: { menu: 'Hiển thị nút' }, batch_show_success: 'Đã hiển thị {{count}} nút', batch_show_error: 'Hiển thị hàng loạt thất bại',
        batch_hide: { menu: 'Ẩn nút' }, batch_hide_success: 'Đã ẩn {{count}} nút', batch_hide_error: 'Ẩn hàng loạt thất bại', batch_enable: { menu: 'Bật nút' }, batch_enable_success: 'Đã bật {{count}} nút', batch_enable_error: 'Bật hàng loạt thất bại',
        batch_disable: { menu: 'Tắt nút' }, batch_disable_success: 'Đã tắt {{count}} nút', batch_disable_error: 'Tắt hàng loạt thất bại',
        batch_reset_traffic: { menu: 'Đặt lại lưu lượng', button: 'Đặt lại lưu lượng {{count}} mục', title: 'Xác nhận đặt lại lưu lượng hàng loạt',
          description: 'Đặt lại lưu lượng của {{count}} nút đã chọn? Lưu lượng sẽ về 0 và trạng thái vô hiệu hóa sẽ được bỏ.', confirm: 'Xác nhận đặt lại' },
        batch_reset_traffic_success: 'Đã đặt lại lưu lượng của {{count}} nút', batch_reset_traffic_error: 'Đặt lại lưu lượng hàng loạt thất bại' },
      form: { add_node: 'Thêm nút', edit_node: 'Chỉnh sửa nút', new_node: 'Tạo nút', type: { placeholder: 'Chọn loại giao thức', select_prompt: 'Vui lòng chọn loại giao thức trước', select_error: 'Vui lòng chọn loại giao thức trước' },
        name: { label: 'Tên nút', placeholder: 'Nhập tên nút', error: 'Nhập tên nút hợp lệ' }, rate: { label: 'Hệ số cơ bản', error: 'Hệ số cơ bản không được để trống', error_numeric: 'Hệ số cơ bản phải là số', error_gte_zero: 'Hệ số cơ bản phải lớn hơn hoặc bằng 0',
          child_node_tooltip: 'Nút con kế thừa hệ số từ nút cha và không thể đặt riêng.', child_node_note: 'Nút con kế thừa hệ số từ nút cha' },
        traffic_limit: { label: 'Giới hạn lưu lượng', placeholder: '0 là không giới hạn', hint: 'Giới hạn lưu lượng nút tính bằng GB; 0 là không giới hạn.', error_numeric: 'Giới hạn lưu lượng phải là số', error_gte_zero: 'Giới hạn lưu lượng phải lớn hơn hoặc bằng 0' },
        banned: { label: 'Vô hiệu hóa nút', description: 'Sau khi vô hiệu hóa, nút sẽ không khả dụng.' },
        dynamic_rate: { section_title: 'Cấu hình hệ số động', enable_label: 'Bật hệ số động', enable_description: 'Đặt hệ số khác nhau theo khoảng thời gian.', rules_label: 'Quy tắc thời gian', add_rule: 'Thêm quy tắc', rule_title: 'Quy tắc {{index}}',
          start_time: 'Thời gian bắt đầu', end_time: 'Thời gian kết thúc', multiplier: 'Hệ số nhân', no_rules: 'Chưa có quy tắc; nhấn nút phía trên để thêm', start_time_error: 'Thời gian bắt đầu không được để trống', end_time_error: 'Thời gian kết thúc không được để trống',
          multiplier_error: 'Hệ số nhân không được để trống', multiplier_error_numeric: 'Hệ số nhân phải là số', multiplier_error_gte_zero: 'Hệ số nhân phải lớn hơn hoặc bằng 0' },
        code: { label: 'ID nút tùy chỉnh', optional: '(không bắt buộc)', placeholder: 'Nhập ID nút tùy chỉnh' }, tags: { label: 'Thẻ nút', placeholder: 'Nhập rồi nhấn Enter để thêm thẻ' },
        groups: { label: 'Nhóm quyền', add: 'Thêm nhóm quyền', placeholder: 'Chọn nhóm quyền', empty: 'Không tìm thấy kết quả' },
        machine: { label: 'Liên kết máy chủ', placeholder: 'Chọn máy chủ (không bắt buộc)', none: 'Triển khai độc lập', enabled_hint: 'Chọn máy chủ này có quản lý nút hay không' },
        host: { label: 'Địa chỉ nút', placeholder: 'Nhập tên miền hoặc IP của nút', error: 'Địa chỉ nút không được để trống' },
        port: { label: 'Cổng kết nối', placeholder: 'Cổng người dùng kết nối', tooltip: 'Cổng người dùng thực tế kết nối; có thể khác cổng máy chủ lắng nghe khi dùng trung chuyển hoặc đường hầm.', sync: 'Đồng bộ sang cổng dịch vụ', error: 'Cổng kết nối không được để trống' },
        server_port: { label: 'Cổng dịch vụ', placeholder: 'Nhập cổng dịch vụ', error: 'Cổng dịch vụ không được để trống', tooltip: 'Cổng thực tế máy chủ lắng nghe.' },
        listen_address: { label: 'Địa chỉ lắng nghe', placeholder: 'Để trống dùng mặc định (0.0.0.0), hoặc nhập: 127.0.0.1, ::1',
          description: 'Địa chỉ IP máy chủ lắng nghe; để trống dùng 0.0.0.0 cho mọi giao diện mạng. Có thể đặt 127.0.0.1 (chỉ cục bộ) hoặc IP cụ thể.', show: 'Địa chỉ lắng nghe', hide: 'Ẩn địa chỉ lắng nghe', optional: 'Không bắt buộc' },
        parent: { label: 'Nút cha', placeholder: 'Chọn nút cha', none: 'Không' }, route: { label: 'Nhóm định tuyến', placeholder: 'Chọn nhóm định tuyến', empty: 'Không tìm thấy kết quả' }, submit: 'Gửi', cancel: 'Hủy', success: 'Gửi thành công' },
      dynamic_form: {
        multiplex: { enabled: { label: 'Ghép kênh (Multiplex)', description: 'Truyền nhiều luồng qua một kết nối TCP để giảm độ trễ bắt tay.' }, protocol: { label: 'Giao thức ghép kênh' },
          max_connections: { label: 'Số kết nối tối đa' }, min_streams: { label: 'Số luồng tối thiểu' }, padding: { label: 'Bật đệm' },
          brutal: { enabled: { label: 'TCP Brutal (kiểm soát tắc nghẽn tích cực)' }, up_mbps: { label: 'Băng thông tải lên' }, down_mbps: { label: 'Băng thông tải xuống' },
            description: 'TCP Brutal tăng tốc ở cả hai đầu; nên đặt băng thông bằng 80%–90% băng thông thực tế. Khi bật, BBR sẽ không còn hiệu lực.' } },
        ech: { description: 'Bật Encrypted Client Hello cho ứng dụng khách TLS được hỗ trợ. Khi để trống cấu hình, hệ thống sẽ thử truy vấn qua DNS.', generate: 'Tự tạo cặp khóa ECH',
          config: { label: 'Cấu hình ECH (PEM)', placeholder: 'Dán cấu hình ECH định dạng PEM, mỗi đoạn một dòng', description: 'Khi để trống, sing-box sẽ thử tải cấu hình ECH qua DNS.' },
          config_path: { label: 'Đường dẫn tệp cấu hình ECH', description: 'Đường dẫn đến tệp cấu hình ECH định dạng PEM.' },
          query_server_name: { label: 'Tên miền truy vấn ECH', placeholder: 'Không bắt buộc; dùng để thay tên miền truy vấn bản ghi HTTPS', description: 'Thay tên miền truy vấn bản ghi HTTPS cho ECH; để trống sẽ dùng server_name.' },
          key: { label: 'Khóa ECH', placeholder: 'Dán nội dung khóa ECH khi backend yêu cầu', description: 'Nội dung khóa ECH dùng khi backend yêu cầu.' },
          key_path: { label: 'Đường dẫn khóa ECH', description: 'Đường dẫn tệp khóa ECH dùng khi backend yêu cầu.' } },
        anytls: { tls: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn' },
          padding_scheme: { label: 'Phương án đệm', placeholder: 'Chọn phương án đệm', edit_btn: 'Chỉnh sửa phương án đệm', configured: 'Đã cấu hình {{count}} quy tắc', not_configured: 'Chưa cấu hình',
            description: 'Phương án đệm lưu lượng; mỗi dòng một quy tắc, hỗ trợ ký tự đại diện *.', use_default: 'Dùng phương án mặc định' } },
        shadowsocks: { cipher: { label: 'Thuật toán mã hóa', placeholder: 'Chọn thuật toán mã hóa', search_placeholder: 'Tìm hoặc nhập thuật toán mã hóa tùy chỉnh...',
            description: 'Chọn thuật toán có sẵn hoặc nhập thuật toán tùy chỉnh.', preset_group: 'Thuật toán có sẵn', custom_group: 'Thuật toán tùy chỉnh', current_value: 'Giá trị hiện tại', use_custom: 'Sử dụng',
            no_results: 'Không tìm thấy thuật toán phù hợp', custom_hint: 'Có thể nhập thuật toán tùy chỉnh, ví dụ: aes-256-cfb', custom_label: 'Tùy chỉnh' },
          plugin: { label: 'Plugin', placeholder: 'Chọn plugin' }, plugin_opts: { label: 'Tùy chọn plugin', description: 'Nhập tùy chọn theo định dạng key=value;key2=value2', placeholder: 'Ví dụ: mode=tls;host=bing.com' },
          client_fingerprint: 'Dấu vân tay ứng dụng khách', client_fingerprint_placeholder: 'Chọn dấu vân tay ứng dụng khách',
          obfs: { label: 'Làm rối', placeholder: 'Chọn cách làm rối', none: 'Không' }, obfs_settings: { path: 'Đường dẫn' },
          cert_config: { tab: 'Chứng chỉ TLS', cert_mode: { label: 'Chế độ chứng chỉ', description: 'Chọn cách cấp chứng chỉ; chỉ một số backend nút hỗ trợ.',
            self_description: 'Tự ký: chỉ cần tên miền; backend nút tự tạo chứng chỉ có hiệu lực 10 năm.', http_description: 'HTTP-01: cổng 80 phải truy cập được để xác thực.',
            dns_description: 'DNS-01: xác thực bằng bản ghi DNS, hỗ trợ chứng chỉ wildcard.', content_description: 'Đẩy nội dung: gửi trực tiếp nội dung chứng chỉ đến nút.' },
            domain: { label: 'Tên miền chứng chỉ' }, email: { label: 'Email thông báo' }, http_port: { label: 'Cổng xác thực', description: 'Cổng xác thực ACME (mặc định 80)' },
            dns_provider: { label: 'Nhà cung cấp DNS', doc_link: 'Xem hướng dẫn cấu hình nhà cung cấp DNS' }, dns_env: { label: 'Biến môi trường (khóa API)', description_short: 'Mỗi dòng một cấu hình KEY=VALUE' },
            cert_content: { label: 'Nội dung chứng chỉ (khóa công khai)' }, key_content: { label: 'Nội dung khóa (khóa riêng)' }, none_desc: 'Chưa bật cấu hình chứng chỉ TLS' } },
        vmess: { tls: { placeholder: 'Chọn mức bảo mật', disabled: 'Không hỗ trợ', enabled: 'Hỗ trợ' },
          tls_settings: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Để trống nếu không dùng' }, allow_insecure: 'Cho phép kết nối không an toàn?' }, network: { label: 'Giao thức truyền tải', placeholder: 'Chọn giao thức truyền tải' } },
        trojan: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn?',
          reality_settings: { server_name: { label: 'Trang đích (dest)', placeholder: 'Ví dụ: example.com' }, server_port: { label: 'Cổng (port)', placeholder: 'Ví dụ: 443' }, allow_insecure: 'Cho phép kết nối không an toàn?',
            private_key: { label: 'Khóa riêng (Private key)' }, public_key: { label: 'Khóa công khai (Public key)' }, short_id: { placeholder: 'Có thể để trống; độ dài là bội số của 2, tối đa 16 ký tự',
              description: 'Danh sách shortId cho ứng dụng khách, dùng ký tự thập lục phân từ 0 đến f.', generate: 'Tạo Short ID', success: 'Tạo Short ID thành công' },
            key_pair: { generate: 'Tạo cặp khóa', success: 'Tạo cặp khóa thành công', error: 'Tạo cặp khóa thất bại' } },
          network: { label: 'Giao thức truyền tải', placeholder: 'Chọn giao thức truyền tải' } },
        hysteria: { version: { label: 'Phiên bản giao thức', placeholder: 'Phiên bản giao thức' }, obfs: { label: 'Làm rối', type: { label: 'Kiểu làm rối', placeholder: 'Chọn kiểu làm rối' },
            password: { label: 'Mật khẩu làm rối', placeholder: 'Nhập mật khẩu làm rối', generate_success: 'Tạo mật khẩu làm rối thành công' } },
          tls: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn?' },
          bandwidth: { up: { label: 'Băng thông tải lên', placeholder: 'Nhập băng thông tải lên', bbr_tip: ', để trống để dùng BBR' }, down: { label: 'Băng thông tải xuống', placeholder: 'Nhập băng thông tải xuống', bbr_tip: ', để trống để dùng BBR' } } },
        vless: { tls: { label: 'Bảo mật', placeholder: 'Chọn mức bảo mật', none: 'Không' }, tls_settings: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Để trống nếu không dùng' }, allow_insecure: 'Cho phép kết nối không an toàn?' },
          reality_settings: { server_name: { label: 'Trang đích (dest)', placeholder: 'Ví dụ: example.com' }, server_port: { label: 'Cổng (port)', placeholder: 'Ví dụ: 443' }, allow_insecure: 'Cho phép kết nối không an toàn?',
            private_key: { label: 'Khóa riêng (Private key)' }, public_key: { label: 'Khóa công khai (Public key)' }, short_id: { placeholder: 'Có thể để trống; độ dài là bội số của 2, tối đa 16 ký tự',
              description: 'Danh sách shortId cho ứng dụng khách, dùng ký tự thập lục phân từ 0 đến f.', generate: 'Tạo Short ID', success: 'Tạo Short ID thành công' },
            key_pair: { generate: 'Tạo cặp khóa', success: 'Tạo cặp khóa thành công', error: 'Tạo cặp khóa thất bại' } },
          network: { label: 'Giao thức truyền tải', placeholder: 'Chọn giao thức truyền tải' }, flow: { label: 'Điều khiển luồng', placeholder: 'Chọn điều khiển luồng' }, encryption: { description: 'Bật mã hóa VLESS' } },
        tuic: { version: { label: 'Phiên bản giao thức', placeholder: 'Chọn phiên bản TUIC' }, password: { label: 'Mật khẩu', placeholder: 'Nhập mật khẩu', generate_success: 'Tạo mật khẩu thành công' },
          congestion_control: { label: 'Kiểm soát tắc nghẽn', placeholder: 'Chọn thuật toán kiểm soát tắc nghẽn' }, udp_relay_mode: { label: 'Chế độ chuyển tiếp UDP', placeholder: 'Chọn chế độ chuyển tiếp UDP' },
          tls: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn?', alpn: { placeholder: 'Chọn giao thức ALPN', empty: 'Không tìm thấy giao thức ALPN khả dụng' } } },
        socks: { version: { label: 'Phiên bản giao thức', placeholder: 'Chọn phiên bản SOCKS' }, tls: { placeholder: 'Chọn mức bảo mật', disabled: 'Không hỗ trợ', enabled: 'Hỗ trợ' },
          tls_settings: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Để trống nếu không dùng' }, allow_insecure: 'Cho phép kết nối không an toàn?' }, network: { label: 'Giao thức truyền tải', placeholder: 'Chọn giao thức truyền tải' } },
        naive: { tls_settings: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Để trống nếu không dùng' }, allow_insecure: 'Cho phép kết nối không an toàn?' },
          tls: { placeholder: 'Chọn mức bảo mật', disabled: 'Không hỗ trợ', enabled: 'Hỗ trợ', server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn' } },
        http: { tls: { placeholder: 'Chọn mức bảo mật', disabled: 'Không hỗ trợ', enabled: 'Hỗ trợ', server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn' },
          tls_settings: { server_name: { label: 'Tên máy chủ (SNI)', placeholder: 'Dùng để xác minh chứng chỉ khi địa chỉ nút khác chứng chỉ' }, allow_insecure: 'Cho phép kết nối không an toàn' } },
        mieru: { transport: { label: 'Giao thức truyền tải', placeholder: 'Chọn giao thức truyền tải' }, traffic_pattern: { label: 'Lưu lượng (Base64)', placeholder: 'Nhập chuỗi Base64 để điều chỉnh hành vi mạng', success: 'Đã tạo mẫu lưu lượng' } },
        cert_config: { tab: 'Chứng chỉ TLS', cert_mode: { label: 'Chế độ chứng chỉ', description: 'Chọn cách cấp chứng chỉ; chỉ một số backend nút hỗ trợ.', none_desc: 'Chưa bật cấu hình chứng chỉ TLS' },
          domain: { label: 'Tên miền chứng chỉ' }, email: { label: 'Email thông báo' }, http_port: { label: 'Cổng xác thực', description: 'Cổng xác thực ACME (mặc định 80)' },
          dns_provider: { label: 'Nhà cung cấp DNS', doc_link: 'Xem hướng dẫn cấu hình nhà cung cấp DNS' }, dns_env: { label: 'Biến môi trường (khóa API)', description_short: 'Mỗi dòng một cấu hình KEY=VALUE' },
          cert_content: { label: 'Nội dung chứng chỉ (khóa công khai)' }, key_content: { label: 'Nội dung khóa (khóa riêng)' } },
        routing: { outbounds_tab: 'Outbounds tùy chỉnh', routes_tab: 'Routes tùy chỉnh', outbounds: 'Outbounds tùy chỉnh (JSON)', routes: 'Routes tùy chỉnh (JSON)',
          error: { must_be_array: 'Phải là một mảng JSON []', invalid_json: 'Định dạng JSON không hợp lệ' } },
        advanced: { trigger_label: 'Cài đặt nâng cao', dialog_title: 'Cấu hình giao thức nâng cao', route_tab: 'Định tuyến', multiplex_tab: 'Ghép kênh' }
      },
      network_settings: { edit_protocol: 'Chỉnh sửa giao thức', edit_protocol_config: 'Chỉnh sửa cấu hình giao thức', edit_padding_scheme: 'Chỉnh sửa phương án đệm',
        use_template: 'Dùng mẫu {{template}}', json_config_placeholder: 'Nhập cấu hình JSON', json_config_placeholder_with_template: 'Nhập cấu hình JSON hoặc chọn mẫu phía trên',
        validation: { must_be_array: 'Cấu hình phải là mảng JSON', must_be_object: 'Cấu hình phải là đối tượng JSON', invalid_json: 'Định dạng JSON không hợp lệ' }, errors: { save_failed: 'Có lỗi khi lưu' } },
      common: { cancel: 'Hủy', confirm: 'Xác nhận' }
    },
    route: {
      title: 'Quản lý định tuyến', description: 'Thêm, xóa và chỉnh sửa các nhóm định tuyến.',
      columns: { id: 'ID nhóm', remarks: 'Ghi chú', action: 'Hành động', actions: 'Thao tác', matchRules: 'Khớp {{count}} quy tắc',
        action_value: { dns: 'DNS: {{value}}', proxy: 'Chuyển tiếp ({{value}})', block: 'Chặn truy cập', direct: 'Kết nối trực tiếp' } },
      actions: { dns: 'Chỉ định máy chủ DNS', block: 'Chặn truy cập', direct: 'Kết nối trực tiếp', proxy: 'Chuyển tiếp' },
      form: { add: 'Thêm định tuyến', edit: 'Chỉnh sửa định tuyến', create: 'Tạo định tuyến', remarks: 'Ghi chú', remarksPlaceholder: 'Nhập ghi chú',
        match: 'Quy tắc khớp', action: 'Hành động', actionPlaceholder: 'Chọn hành động', dns: 'Máy chủ DNS', dnsPlaceholder: 'Nhập máy chủ DNS',
        proxy: 'Thẻ chuyển tiếp (Outbound Tag)', proxyPlaceholder: 'Nhập thẻ chuyển tiếp', cancel: 'Hủy', submit: 'Gửi', validation: { remarks: 'Nhập ghi chú hợp lệ' } },
      toolbar: { searchPlaceholder: 'Tìm định tuyến...', reset: 'Đặt lại' },
      messages: { deleteConfirm: 'Xác nhận xóa', deleteDescription: 'Nhóm định tuyến sẽ bị xóa vĩnh viễn và không thể khôi phục. Tiếp tục?',
        deleteButton: 'Xóa', deleteSuccess: 'Xóa thành công', createSuccess: 'Tạo thành công', updateSuccess: 'Cập nhật thành công' }
    },
    ticket: {
      title: 'Quản lý yêu cầu hỗ trợ', description: 'Xem, trả lời và đóng yêu cầu hỗ trợ của người dùng.',
      columns: { id: 'Mã yêu cầu', subject: 'Chủ đề', level: 'Mức ưu tiên', status: 'Trạng thái', updated_at: 'Cập nhật lần cuối', created_at: 'Thời gian tạo', actions: 'Thao tác' },
      status: { closed: 'Đã đóng', replied: 'Đã trả lời', pending: 'Chờ trả lời', processing: 'Đang xử lý' },
      level: { low: 'Ưu tiên thấp', medium: 'Ưu tiên trung bình', high: 'Ưu tiên cao' },
      filter: { placeholder: 'Tìm {field}...', no_results: 'Không tìm thấy kết quả', selected: 'Đã chọn {count} mục', clear: 'Xóa bộ lọc' },
      actions: { view_details: 'Xem chi tiết', close_ticket: 'Đóng yêu cầu', close_confirm_title: 'Xác nhận đóng yêu cầu',
        close_confirm_description: 'Đóng yêu cầu này? Yêu cầu sẽ chuyển sang danh sách đã đóng nhưng vẫn có thể tiếp tục trả lời.',
        close_confirm_button: 'Xác nhận đóng', close_success: 'Đã đóng yêu cầu', view_ticket: 'Xem yêu cầu' },
      detail: { no_messages: 'Chưa có tin nhắn', created_at: 'Tạo lúc', sender_admin: 'Quản trị viên', sender_user: 'Người dùng',
        user_info: 'Thông tin người dùng', traffic_records: 'Lịch sử lưu lượng', order_records: 'Lịch sử đơn hàng',
        input: { closed_reply_placeholder: 'Yêu cầu đã đóng, vẫn có thể trả lời...', closed_hint: 'Yêu cầu đã đóng nhưng vẫn có thể trả lời; tin nhắn mới sẽ được thêm vào yêu cầu này.',
          reply_placeholder: 'Nhập nội dung trả lời...', sending: 'Đang gửi...', send: 'Gửi' } },
      list: { title: 'Danh sách yêu cầu', search_placeholder: 'Tìm tiêu đề yêu cầu hoặc email', no_tickets: 'Không có yêu cầu',
        no_open_tickets: 'Không có yêu cầu đang xử lý', no_closed_tickets: 'Không có yêu cầu đã đóng', no_search_results: 'Không tìm thấy yêu cầu phù hợp',
        collapse: 'Thu gọn danh sách', expand: 'Mở rộng danh sách' }
    },
    order: {
      title: 'Quản lý đơn hàng', description: 'Xem và phân bổ đơn hàng của người dùng.',
      table: { columns: { tradeNo: 'Mã đơn hàng', type: 'Loại', plan: 'Gói đăng ký', period: 'Chu kỳ', amount: 'Số tiền thanh toán',
        status: 'Trạng thái đơn hàng', commission: 'Tiền hoa hồng', commissionStatus: 'Trạng thái hoa hồng', createdAt: 'Thời gian tạo' } },
      type: { NEW: 'Mua mới', RENEWAL: 'Gia hạn', UPGRADE: 'Nâng cấp', RESET_FLOW: 'Đặt lại lưu lượng' },
      period: { month_price: 'Hàng tháng', quarter_price: 'Hàng quý', half_year_price: '6 tháng', year_price: 'Hàng năm',
        two_year_price: '2 năm', three_year_price: '3 năm', onetime_price: 'Một lần', reset_price: 'Gói đặt lại lưu lượng' },
      status: { PENDING: 'Chờ thanh toán', PROCESSING: 'Đang kích hoạt', CANCELLED: 'Đã hủy', COMPLETED: 'Đã hoàn tất',
        DISCOUNTED: 'Đã khấu trừ', tooltip: 'Sau khi đánh dấu đã thanh toán, hệ thống sẽ kích hoạt và hoàn tất đơn hàng' },
      commission: { PENDING: 'Chờ xác nhận', PROCESSING: 'Đang chi trả', VALID: 'Hợp lệ', INVALID: 'Không hợp lệ' },
      actions: { markAsPaid: 'Đánh dấu đã thanh toán', cancel: 'Hủy đơn hàng', openMenu: 'Mở menu', reset: 'Đặt lại' },
      search: { placeholder: 'Tìm đơn hàng...' },
      dialog: { title: 'Thông tin đơn hàng', basicInfo: 'Thông tin cơ bản', amountInfo: 'Thông tin số tiền', timeInfo: 'Thông tin thời gian',
        commissionInfo: 'Thông tin hoa hồng', commissionStatusActive: 'Hợp lệ', addOrder: 'Thêm đơn hàng', assignOrder: 'Phân bổ đơn hàng',
        fields: { userEmail: 'Email người dùng', userPhone: 'Số điện thoại người dùng', orderPeriod: 'Chu kỳ đơn hàng', subscriptionPlan: 'Gói đăng ký',
          callbackNo: 'Mã giao dịch phản hồi', paymentAmount: 'Số tiền thanh toán', balancePayment: 'Thanh toán bằng số dư', discountAmount: 'Số tiền giảm giá',
          refundAmount: 'Số tiền hoàn lại', deductionAmount: 'Số tiền khấu trừ', createdAt: 'Thời gian tạo', updatedAt: 'Thời gian cập nhật',
          commissionStatus: 'Trạng thái hoa hồng', commissionAmount: 'Tiền hoa hồng', actualCommissionAmount: 'Hoa hồng thực tế', inviteUser: 'Người giới thiệu', inviteUserId: 'ID người giới thiệu' },
        placeholders: { email: 'Nhập email người dùng', plan: 'Chọn gói đăng ký', period: 'Chọn chu kỳ đăng ký', amount: 'Nhập số tiền thanh toán' },
        actions: { cancel: 'Hủy', confirm: 'Xác nhận' }, messages: { addSuccess: 'Thêm thành công' } }
    }
  };

  function placeholders(text) {
    return (text.match(/\{\{[^{}]+\}\}|\{[a-zA-Z_][a-zA-Z0-9_]*\}/g) || []).sort().join('\u0000');
  }

  function apply(target, source) {
    Object.keys(source).forEach(function (key) {
      if (!Object.prototype.hasOwnProperty.call(target, key)) return;
      if (typeof source[key] === 'string' && typeof target[key] === 'string') {
        if (placeholders(target[key]) === placeholders(source[key])) target[key] = source[key];
      } else if (source[key] && target[key] && typeof source[key] === 'object' && typeof target[key] === 'object') {
        apply(target[key], source[key]);
      }
    });
  }

  apply(translations, vietnamese);
}());
