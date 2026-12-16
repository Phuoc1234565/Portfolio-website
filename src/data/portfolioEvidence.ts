// Workflow steps summarize observed UI, implementation, or the packaged demos.
export const flows: Record<string, string[]> = {
  'nhip-club': ['Lễ tân quét QR, lượt vào không trừ buổi PT', 'PT đánh dấu đã dạy, hội viên xác nhận', 'Hệ thống trừ một buổi và ghi nhận một khoản công'],
  'tro-tdmu': ['Tìm và so sánh phòng theo ngân sách', 'Chủ trọ gửi tin để quản trị duyệt', 'Quản lý hợp đồng, điện nước và hóa đơn theo quyền'],
  'xem-phim-ai-moi-ngay': ['Khám phá phim hoặc lọc theo thể loại', 'Mở tập và xem phụ đề', 'Lưu tiến độ để xem tiếp'],
  fantasy: ['Chọn nhân vật và vào bản đồ', 'Vòng lặp Java nhận thao tác và kiểm đòn đánh', 'Cập nhật HUD, phần thưởng và tiến độ chơi'],
  'music-app': ['Tìm bài hoặc mở playlist cá nhân', 'Media3 quản lý phiên phát', 'Nếu bản thu có mốc đồng bộ, tô lời theo thời gian'],
  quiz: ['Chọn môn và chương', 'Ôn câu hỏi hoặc làm đề thử', 'Xem lại đáp án và giải thích'],
  food: ['Xem danh sách và chi tiết món', 'Thêm món vào giỏ', 'Xem giỏ và điều chỉnh lựa chọn'],
  plate: ['CameraX nhận khung hình', 'ML Kit nhận dạng ký tự', 'Kiểm tra lại biển số trên giao diện'],
  fruit: ['Chọn chế độ chơi', 'Vuốt để cắt trái cây', 'Xem điểm và kết quả'],
  gallery: ['Mở ảnh theo album', 'Xem hoặc chỉnh ảnh', 'Quản lý ảnh và thùng rác'],
  'check-in': ['Chọn lớp và buổi học', 'Đọc mã vạch trên thẻ sinh viên', 'Repository cập nhật lượt điểm danh'],
  weather: ['Tìm địa điểm', 'Lấy dữ liệu từ OpenWeather', 'Xem dự báo hoặc lưu địa điểm'],
  battery: ['Đọc trạng thái thiết bị', 'Hiển thị thông số và các chế độ', 'Theo dõi thay đổi trên màn hình'],
  churn: ['Nhập một hồ sơ hoặc tải CSV', 'Random Forest dự đoán', 'Hiển thị kết quả và lưu lịch sử'],
}

export type TechGroup = { title: string; tags: string[] }
const buckets: [string, string[]][] = [
  ['Ngôn ngữ', ['Java', 'JavaScript','TypeScript','SQL','Python','HTML', 'HTML5','CSS', 'XML', 'Android XML']],
  ['Frontend', ['React','React + Vite','Vue','Vite','Next.js','Tailwind CSS','Three.js','shadcn/ui','FullCalendar','Recharts']],
  ['Backend', ['NestJS','Node.js','Express','Flask','Supabase Auth','Firebase Authentication']],
  ['Database', ['SQLite','PostgreSQL','Cloud Firestore','Cloud Firestore (Firebase)','Supabase (PostgreSQL)']],
  ['Môi trường lập trình', ['Visual Studio Code','VS Code','Android Studio','Unity']],
]
const perProject: Record<string, TechGroup[]> = {
  'music-app': [{title:'Backend',tags:['Firebase Authentication','Audius API']},{title:'Database',tags:['Cloud Firestore (Firebase)']}],
  'nhip-club': [{title:'Frontend',tags:['React','Vite']},{title:'Backend',tags:['NestJS']},{title:'Database',tags:['PostgreSQL']}],
  'tro-tdmu': [{title:'Frontend',tags:['Next.js']},{title:'Backend',tags:['Supabase Auth']},{title:'Database',tags:['Supabase (PostgreSQL)']}],
  plate: [{title:'Backend',tags:['Firebase Authentication']},{title:'Database',tags:['Cloud Firestore']}],
  gallery: [{title:'Database',tags:['Cloud Firestore']}],
}
export function techGroups(slug:string,stack:string[],category:string):TechGroup[]{
 const groups: TechGroup[]=buckets.map(([title,names])=>({title,tags:stack.filter(tag=>names.includes(tag))}))
 for(const extra of perProject[slug]??[]){
   const group=groups.find(g=>g.title===extra.title)
   if(group)group.tags=[...new Set([...group.tags,...extra.tags])]
 }
 if(category==='Android'||slug==='fantasy'||slug==='fruit'){
   const ide=groups.find(g=>g.title==='Môi trường lập trình')
   if(ide&&!ide.tags.includes('Android Studio'))ide.tags.push('Android Studio')
 }
 const included=new Set(groups.flatMap(g=>g.tags))
 const rest=stack.filter(tag=>!included.has(tag)&&!(tag==='Firebase'&&(perProject[slug]?.some(g=>g.title==='Database')))&&!(tag==='Supabase'&&slug==='tro-tdmu'))
 return [...groups.filter(g=>g.tags.length),...(rest.length?[{title:'Công nghệ & công cụ',tags:rest}]:[])]
}
