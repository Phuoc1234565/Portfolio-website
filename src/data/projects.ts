import quizCover from '../assets/quiz.webp'
import { profile } from './profile'
import { fantasy } from './fantasy'

export interface Project {
  slug: string
  title: string
  category: 'Web' | 'Android' | 'Game' | 'Khác'
  summary: string
  role: string
  stack: string[]
  highlights: string[]
  cover?: string
  coverAlt?: string
  repoUrl?: string
  demoUrl?: string
  demoNote?: string
  featured: boolean
  caseStudy?: { title: string; body: string }[]
}

export const projects: Project[] = [
  fantasy,
  {
    slug: 'quiz', title: 'Thư viện trắc nghiệm', category: 'Web', featured: false,
    summary: 'Một nơi để ôn theo chương, làm đề thử và hiểu vì sao một đáp án đúng.',
    role: 'Phát triển website ôn tập và đưa bản học viên lên Vercel.',
    stack: ['JavaScript', 'Vercel'],
    highlights: [
      'Sinh đề giữa kỳ từ ngân hàng câu hỏi môn Quản trị hệ thống.',
      'Tạo bản nháp bộ câu hỏi từ Word, PDF hoặc ảnh để rà soát trước khi duyệt.',
      'Tách quyền học viên và quản trị trên cùng tên miền.',
    ],
    cover: quizCover,
    coverAlt: 'Màn hình đăng nhập của Thư viện trắc nghiệm, bên trái là phần giới thiệu cách ôn theo chương.',
    demoUrl: 'https://thu-vien-trac-nghiem.vercel.app/',
    demoNote: 'Cần tài khoản để vào khu học viên.',
  },
  {
    slug: 'plate', title: 'PlateVN', category: 'Android', featured: false,
    summary: 'Đọc biển số xe máy và ô tô ngay từ camera điện thoại.',
    role: 'Tham gia phát triển ứng dụng nhận dạng biển số trên Android.',
    stack: ['Java', 'CameraX', 'ML Kit'],
    highlights: [
      'Dùng CameraX để lấy khung hình và ML Kit để nhận dạng ký tự.',
      'Dùng Firebase Auth để đăng nhập và Firestore để lưu dữ liệu.',
    ],
    repoUrl: profile.github + '/Plate-App',
  },
  {
    slug: 'fruit', title: 'Fruit Slash', category: 'Game', featured: false,
    summary: 'Trò chơi chém trái cây bằng thao tác vuốt trên màn hình Android.',
    role: 'Phát triển game 2D trên Android bằng Java.',
    stack: ['Java', 'Android Studio', 'Gradle'],
    highlights: [
      'GameActivity điều khiển màn chơi, BladeTrailView vẽ vệt chém theo thao tác vuốt.',
      'Tách màn chọn chế độ, màn chơi và màn kết quả.',
    ],
    repoUrl: profile.github + '/Fruit-Slash',
  },
  {
    slug: 'gallery', title: 'GalleryApp', category: 'Android', featured: false,
    summary: 'Quản lý ảnh theo album, xem và chỉnh sửa ảnh trên điện thoại.',
    role: '', stack: ['Java', 'XML', 'Firebase'],
    highlights: [
      'Các màn hình thư viện, album, chỉnh sửa và thùng rác được tách thành Activity riêng.',
      'Màn hình tài khoản đọc và cập nhật hồ sơ người dùng trên Firestore.',
    ],
    repoUrl: profile.github + '/GalleryApp',
  },
  {
    slug: 'check-in', title: 'Student Check-in', category: 'Android', featured: false,
    summary: 'Điểm danh theo lớp bằng mã vạch trên thẻ sinh viên.',
    role: '', stack: ['Java', 'Supabase', 'SQL'],
    highlights: [
      'AttendanceRepository quản lý dữ liệu điểm danh, tách khỏi dữ liệu lớp và xác thực.',
      'Bộ truy vấn SQL đi kèm minh họa cách xem buổi học và tỷ lệ chuyên cần.',
    ],
    repoUrl: profile.github + '/Student-Check-in-App',
  },
  {
    slug: 'weather', title: 'Weather App', category: 'Android', featured: false,
    summary: 'Tra cứu dự báo thời tiết theo địa điểm và lưu những nơi thường xem.',
    role: '', stack: ['Java', 'Android', 'OpenWeather'],
    highlights: [
      'OpenWeatherService phụ trách giao tiếp với dịch vụ thời tiết.',
      'Ứng dụng tách màn tìm địa điểm, danh sách yêu thích và dự báo chi tiết.',
    ],
    repoUrl: profile.github + '/Weather-App',
  },
  {
    slug: 'battery', title: 'Battery Saver', category: 'Android', featured: false,
    summary: 'Theo dõi tình trạng pin, xem thống kê và các chế độ quản lý pin.',
    role: '', stack: ['Java', 'XML', 'Gradle'],
    highlights: [
      'Mỗi màn hình có một Fragment Java và một layout XML tương ứng.',
      'MainActivity quản lý thanh điều hướng dưới và ngăn điều hướng bên.',
    ],
    repoUrl: profile.github + '/BatteryApp',
  },
  {
    slug: 'food', title: 'Food Store', category: 'Web', featured: false,
    summary: 'Đồ án giao diện cửa hàng đồ ăn với danh sách sản phẩm và giỏ hàng.',
    role: '', stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['Các trang HTML riêng cho sản phẩm, giỏ hàng, bài viết và liên hệ.'],
    repoUrl: profile.github + '/DoAn-Front-end',
  },
  {
    slug: 'microservices', title: '.NET Microservices PoC', category: 'Khác', featured: false,
    summary: 'Thử nghiệm phân chia nghiệp vụ bảo hiểm thành nhiều dịch vụ độc lập.',
    role: '', stack: ['C#', 'ASP.NET Core'],
    highlights: ['Solution tách các API xác thực, hợp đồng, định phí, sản phẩm và thanh toán.', 'AgentPortal và các project kiểm thử nằm cùng solution.'],
    repoUrl: profile.github + '/DotNetMicroservicesPoc',
  },
  {
    slug: 'churn', title: 'Customer Churn Prediction', category: 'Khác', featured: false,
    summary: 'Phân tích hồ sơ khách hàng để dự đoán khả năng rời bỏ dịch vụ.',
    role: '', stack: ['Python', 'Flask', 'scikit-learn', 'SQLite'],
    highlights: [
      'Mô hình Random Forest xử lý dữ liệu từ một hồ sơ hoặc danh sách CSV.',
      'Giao diện Flask hiển thị kết quả và lưu lịch sử dự đoán bằng SQLite.',
    ],
    repoUrl: profile.github + '/ChuyenDeXuLyDuLieu',
  },
  {
    slug: 'vo-chuc', title: 'Vô Chức Kỷ Nguyên', category: 'Game', featured: false,
    summary: 'Bản dựng thử cảnh 2D và giao diện trong Godot.',
    role: '', stack: ['Godot'],
    highlights: ['Project Godot chứa hai scene control.tscn và node_2d.tscn cùng tài nguyên hình ảnh.'],
    repoUrl: profile.github + '/Vo-Chuc-Ky-Nguyen',
  },
]
