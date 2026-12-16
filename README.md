# Portfolio của Thế Phước

Portfolio tiếng Việt của Nguyễn Thế Phước, sinh viên Công nghệ thông tin tại Đại học Thủ Dầu Một. Game2D Fantasy mở đầu danh mục. Mỗi dự án có mô tả đối chiếu từ mã nguồn hoặc demo công khai. Phần tìm kiếm hỗ trợ tên và công nghệ, kể cả khi nhập không dấu.

[Xem bản đang chạy trên Vercel](https://pixel-workfolio.vercel.app/) · [GitHub cá nhân](https://github.com/Phuoc1234565)

## Chạy trên máy

Dự án dùng Vue 3, TypeScript, Vite, Tailwind CSS 4 và Three.js. Scene chân dung được tải riêng khi cần; chế độ giảm chuyển động dùng hình tĩnh. Font Playfair Display và DM Sans được đóng gói cùng website. Dữ liệu dự án nằm trong mã nguồn và bộ lọc chạy ngay trong trình duyệt.

Dùng npm theo `package-lock.json`. Bản local đã được chạy bằng Node.js 24.

```sh
npm ci
npm run dev
```

Tạo và xem bản production tại địa chỉ Vite in ra trong terminal.

```sh
npm run build
npm run preview
```

Lệnh build chạy kiểm tra kiểu với `vue-tsc` rồi xuất website tĩnh vào `dist/`. Khi dùng Vercel, thư mục gốc là thư mục chứa `package.json`, preset là **Vite**, build command là `npm run build` và output directory là `dist`.

## Cấu trúc

```text
public/
  favicon.svg, og-cover.webp, robots.txt
src/
  assets/             Chân dung, ảnh demo và icon công nghệ
  components/         Header, hero, danh sách, thẻ và dialog dự án
  data/
    profile.ts        Tên hiển thị, lời giới thiệu và GitHub
    projects.ts       Nội dung và liên kết của từng dự án
    fantasy.ts        Case study đối chiếu tại commit GĐ2
    skills.ts         Danh sách kỹ năng theo nhóm
  styles/
    main.css          Màu sắc, typography, bố cục và breakpoint
    motion.css        Hiệu ứng xuất hiện và chế độ giảm chuyển động
  App.vue             Bố cục chính, kỹ năng, hành trình và liên hệ
  main.ts             Điểm khởi động Vue
docs/previews/        Ảnh chụp bản build local
index.html            Ngôn ngữ, SEO, canonical và Open Graph
vite.config.ts        Plugin Vue và Tailwind
tsconfig.json         Cấu hình TypeScript
package.json
package-lock.json
```

## Chỉnh thông tin và thêm dự án

- Sửa tên, phần giới thiệu và địa chỉ GitHub trong `src/data/profile.ts`. Thay chân dung tại `src/assets/portrait.jpg`. Khi thay thông tin chia sẻ, cập nhật `index.html` và `public/og-cover.webp`.
- Thêm một phần tử kiểu `Project` vào `src/data/projects.ts`. Dùng `slug` duy nhất, chọn nhóm Web, Android, Game hoặc Khác, viết bài toán vào `summary`, phần việc thực hiện vào `role` và ghi 1–3 chi tiết có thể kiểm chứng vào `highlights`.
- Đặt ảnh thật vào `src/assets/`, import ở đầu file dữ liệu rồi gán cho `cover` và viết `coverAlt`. Có thể bỏ các trường ảnh, `repoUrl` hoặc `demoUrl` khi chưa có nguồn. `featured: true` bật bố cục lớn cho dự án tiêu điểm.
- `ProjectsSection.vue` tạo bộ lọc từ các nhóm trong dữ liệu. `ProjectCard.vue` hiển thị kết quả và `ProjectDetail.vue` nhận cùng bản ghi khi mở chi tiết.
- Thêm kỹ năng trong `src/data/skills.ts` cùng icon ở `src/assets/tech/`. Giữ danh sách gắn với công nghệ đã dùng trong các dự án.

## Nội dung và hình ảnh

Chân dung, icon và mô tả kỹ thuật được đối chiếu với portfolio đang công khai. Ảnh bìa Thư viện trắc nghiệm được chụp từ màn hình đăng nhập của demo. Case study Game2D Fantasy dùng sơ đồ hành trình tự vẽ và đối chiếu với mã nguồn tại [commit GĐ2](https://github.com/Phuoc1234565/Game-2D-Fantasy-RPG-/commit/c1a161cfaa57e49c28830d9e3ee78cf90383c9d7). [Portfolio gốc](https://pixel-workfolio.vercel.app/) · [Thư viện trắc nghiệm](https://thu-vien-trac-nghiem.vercel.app/) · [PlateVN](https://github.com/Phuoc1234565/Plate-App) · [Fruit Slash](https://github.com/Phuoc1234565/Fruit-Slash)

## Kiểm tra giao diện

Chrome và Playwright được dùng để kiểm tra ở chiều rộng 390, 768 và 1440px. Các luồng gồm mở và đóng menu, chuyển section, đổi bộ lọc, mở dialog bằng bàn phím, đóng bằng Escape, trả focus, đổi giao diện, giảm chuyển động và quay về đầu trang. Các mục dự án, kỹ năng và liên hệ dùng anchor, còn dialog dùng phần tử HTML `dialog`.

[Desktop](docs/previews/desktop.webp) · [Mobile](docs/previews/mobile.webp) · [Mục dự án](docs/previews/projects.webp) · [Case study](docs/previews/case-study.webp) · [Footer](docs/previews/footer.webp) · [Clip cuộn](docs/previews/scroll.webp)


## CV công khai

Repo chỉ chứa mã nguồn, không kèm PDF CV cá nhân. Để bật nút tải trong bản build riêng, đặt bản PDF đã duyệt để công khai tại `public/cv/nguyen-the-phuoc-cv.pdf` rồi chạy lại build. Website tự ẩn nút tải khi thiếu tệp.

## Giao diện hồ sơ dự án

- `src/data/catalog.json`: danh mục 14 dự án, nội dung và bằng chứng công khai. `public/project-media/` giữ các ảnh/video demo được dùng trong giao diện, không chứa tài khoản thử nghiệm hoặc cấu hình môi trường.
- `src/styles/portfolio-ux.css`: nền giấy xám/xanh, chữ sans hỗ trợ tiếng Việt, một điểm nhấn 3D ở phần giới thiệu, bố cục danh sách dễ quét. Tôn trọng thiết lập giảm chuyển động của hệ thống; có thể thử `?motion=reduce` hoặc `?motion=full`.
- `npm ci`, `npm run build`, `npm run preview`. Build tạo metadata, đường dẫn tĩnh cho từng dự án và sitemap. CV không nằm trên Git; chỉ bật `VITE_PUBLIC_CV=verified` khi cung cấp bản công khai đã kiểm duyệt ở `public/cv/nguyen-the-phuoc-cv.pdf`, hoặc cấu hình `VITE_PUBLIC_CV_URL` tới bản công khai được duyệt. Không thêm CV gốc vào Git.
- Kiểm trên browser ở 320/390/768/1440 px: tìm kiếm có/không dấu, bộ lọc, bàn phím + Escape mở hồ sơ, quay lại giữ lọc, mục lục dự án, gallery, giao diện tối và chế độ giảm chuyển động. Video Nhịp Club có 12 chương; TrọTDMU giữ menu 720p/480p và tua nhanh.
