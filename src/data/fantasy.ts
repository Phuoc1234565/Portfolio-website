import type { Project } from './projects'

export const fantasy: Project = {
  slug: 'fantasy',
  title: 'Game2D Fantasy',
  category: 'Game',
  featured: true,
  summary: 'Game nhập vai 2D góc nhìn từ trên xuống trên Android. Chọn Kiếm Sĩ hoặc Pháp Sư, khám phá Làng Tân Thủ, giao chiến ở Bãi Quái và tiến vào Hầm Ngục.',
  role: '',
  stack: ['Java', 'Android SDK', 'XML', 'SurfaceView', 'Canvas', 'SQLite'],
  repoUrl: 'https://github.com/Phuoc1234565/Game-2D-Fantasy-RPG-/',
  highlights: [],
  caseStudy: [
    {
      title: 'Từ Làng Tân Thủ đến Hầm Ngục',
      body: 'Người chơi chọn Kiếm Sĩ hoặc Pháp Sư ở sảnh nhân vật. Joystick điều khiển hướng đi, còn các nút trên màn hình kích hoạt đòn đánh thường và kỹ năng. Từ những cuộc gặp NPC trong làng, hành trình mở ra Bãi Quái rồi đến trận đấu boss trong Hầm Ngục.',
    },
    {
      title: 'Một vòng chơi sau mỗi trận đánh',
      body: 'Sau khi chiến đấu, người chơi nhặt vật phẩm vào túi, chọn trang bị cho nhân vật rồi quay lại bản đồ. Rương và cửa hàng bổ sung nguồn vật phẩm. Rèn đồ và nấu ăn mở thêm cách sử dụng nguyên liệu. Người chơi có thể chọn thú cưng đồng hành và nhận thưởng khi hoàn thành nhiệm vụ ngày.',
    },
    {
      title: 'Từ joystick đến khung hình',
      body: 'Ứng dụng dùng Java và bố cục XML. Trong màn chơi, GameSurfaceView cập nhật bản đồ, NPC, quái, đạn và vật phẩm rơi theo khoảng thời gian giữa hai lần cập nhật. Để vẽ một khung hình, lớp này lấy Canvas bằng lockCanvas(), sau đó gọi unlockCanvasAndPost() để hiển thị kết quả trên SurfaceView.',
    },
    {
      title: 'Hai tình huống trong chiến đấu',
      body: 'Boss chuyển sang pha 2 khi còn 66% máu hoặc thấp hơn và pha 3 từ 33% trở xuống. Sau animation chết của quái, handleEnemyDeathAndDrops gọi markRewarded() trước khi xử lý vàng và vật phẩm. Cờ này được đánh dấu trong một hàm đồng bộ và khiến lần gọi lặp cho cùng con quái thoát trước khi phát thưởng.',
    },
    {
      title: 'Lưu tiến trình theo tài khoản',
      body: 'DatabaseHelper tạo các bảng SQLite cho tài khoản, nhân vật, túi đồ, tiến trình và lịch sử chiến đấu. SharedPreferences giữ những trạng thái nhỏ theo tài khoản. Chẳng hạn, PetManager nhớ thú cưng đang được chọn, còn DailyQuests ghi tiến độ từng nhiệm vụ và việc người chơi đã nhận thưởng hay chưa.',
    },
    {
      title: 'Hai mốc phát triển',
      body: 'GĐ1 hoàn thành màn hình chính và sảnh chọn chức nghiệp. GĐ2 nối các màn hình này với vòng chơi trên bản đồ, chiến đấu và hệ thống vật phẩm, đồng thời bổ sung hiệu ứng sprite, âm thanh và lịch sử chiến đấu.',
    },
  ],
}
