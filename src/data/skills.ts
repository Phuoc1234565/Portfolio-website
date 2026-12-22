const icons = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' })
function skill(name: string, icon: string, use: string, examples: string[]) {
  return { name, icon: icons['../assets/tech/' + icon + '.svg'] ?? '/project-media/' + icon + '.svg', use, examples }
}

export const skills = [
  { title:'Ngôn ngữ', symbol:'braces', items:[
    skill('TypeScript','typescript','Khai báo kiểu cho dữ liệu phòng trọ, lịch tập và các thành phần giao diện.', ['tro-tdmu','nhip-club','xem-phim-ai-moi-ngay']),
    skill('JavaScript','javascript','Xử lý tương tác, chuyển câu hỏi và chấm điểm bài trắc nghiệm.', ['quiz','food']),
    skill('Java','java','Xử lý thao tác trên Android, từ điều khiển nhân vật đến phát nhạc và nhận ảnh từ camera.', ['fantasy','music-app','plate','fruit']),
    skill('Python','python','Xử lý dữ liệu khách hàng và chạy mô hình dự đoán khả năng rời dịch vụ.', ['churn']),
  ]},
  { title:'Frontend', symbol:'layers', items:[
    skill('Vue.js','vuedotjs','Chia portfolio thành các thành phần giao diện và cập nhật danh sách khi người xem lọc dự án.', ['portfolio']),
    skill('React','react','Tạo bộ lọc, biểu mẫu và giao diện riêng cho từng nhóm người dùng.', ['nhip-club','tro-tdmu','xem-phim-ai-moi-ngay']),
    skill('Next.js','nextdotjs','Tổ chức các trang tìm phòng, xem chi tiết và phát phim theo tập.', ['tro-tdmu','xem-phim-ai-moi-ngay']),
    skill('Tailwind CSS','tailwindcss','Điều chỉnh bố cục theo kích thước màn hình và tái sử dụng các kiểu hiển thị.', ['nhip-club','tro-tdmu','xem-phim-ai-moi-ngay']),
    skill('Three.js','threedotjs','Dựng các hạt sáng quay trong không gian 3D phía sau ảnh chân dung trên trang giới thiệu.', ['portfolio']),
    skill('HTML5','html5','Tổ chức nội dung và biểu mẫu web với các thẻ có ý nghĩa rõ ràng.', ['food','portfolio']),
    skill('CSS3','css3','Thiết kế bố cục tương thích điện thoại, màu giao diện và hiệu ứng chuyển động.', ['food','portfolio']),
  ]},
  { title:'Backend', symbol:'cloud', items:[
    skill('Node.js','nodedotjs','Chạy dịch vụ phía máy chủ và công cụ đóng gói ứng dụng web.', ['nhip-club','portfolio']),
    skill('NestJS','nestjs','Tách các nghiệp vụ quản lý lớp, buổi tập và phân quyền thành từng mô-đun.', ['nhip-club']),
    skill('Express','express','Tiếp nhận yêu cầu HTTP cho các API quản lý phòng tập trong NestJS.', ['nhip-club']),
    skill('Supabase','supabase','Xác thực tài khoản và lưu dữ liệu cho các ứng dụng web và Android.', ['tro-tdmu','xem-phim-ai-moi-ngay','check-in']),
    skill('Flask','flask','Nhận thông tin khách hàng từ biểu mẫu và trả kết quả dự đoán lên giao diện web.', ['churn']),
    skill('Firebase Authentication','firebase','Quản lý đăng nhập và nhận diện tài khoản người dùng trong ứng dụng Android.', ['music-app','plate']),
  ]},
  { title:'Cơ sở dữ liệu', symbol:'database', items:[
    skill('SQLite','sqlite','Lưu dữ liệu cục bộ, chẳng hạn tiến trình của từng nhân vật trong game.', ['fantasy','churn']),
    skill('PostgreSQL','postgresql','Quản lý quan hệ giữa tài khoản, phòng thuê, hợp đồng, hóa đơn và lịch đặt.', ['tro-tdmu','nhip-club','xem-phim-ai-moi-ngay']),
    skill('Cloud Firestore','firebase','Tổ chức dữ liệu theo tài khoản và đồng bộ thư viện cá nhân giữa các phiên sử dụng.', ['music-app','gallery']),
  ]},
  { title:'Môi trường lập trình', symbol:'code', items:[
    skill('Visual Studio Code','vscode','Soạn mã, quản lý tệp và chạy lệnh kiểm tra trong các dự án web.', ['portfolio','tro-tdmu']),
    skill('Android Studio','androidstudio','Thiết kế giao diện XML và kiểm tra ứng dụng Android trên thiết bị.', ['music-app','plate','fantasy','fruit']),
  ]},
  { title:'Android & game', symbol:'device', items:[
    skill('CameraX','camerax','Đưa khung hình từ camera điện thoại vào quy trình đọc ký tự trên biển số xe.', ['plate']),
  ]},
  { title:'Công cụ', symbol:'route', items:[
    skill('Vite','vite','Chạy máy chủ phát triển và đóng gói ứng dụng Vue hoặc React để triển khai.', ['portfolio','nhip-club']),
    skill('Prisma','prisma','Mô tả quan hệ dữ liệu và truy vấn PostgreSQL từ dịch vụ quản lý phòng tập.', ['nhip-club']),
    skill('Gradle','gradle','Quản lý thư viện và đóng gói các bản ứng dụng Android.', ['fruit','battery']),
    skill('Git','git','Lưu lịch sử, thử nghiệm thay đổi trên nhánh riêng và gộp mã sau khi kiểm tra.', ['portfolio','fantasy']),
    skill('GitHub','github','Quản lý kho mã và chia sẻ mã nguồn của từng dự án.', ['portfolio','nhip-club','tro-tdmu']),
  ]},
] as const
