const icons = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' })
const skill = (name: string, icon: string) => ({ name, icon: icons['../assets/tech/' + icon + '.svg'] ?? '/project-media/' + icon + '.svg' })

export const skills = [
  { title: 'Ngôn ngữ', note:'Lập trình giao diện, nghiệp vụ và dữ liệu.', items:[skill('TypeScript','typescript'),skill('JavaScript','javascript'),skill('Java','java'),skill('Python','python')] },
  { title: 'Frontend', note:'Dựng từ giao diện HTML đến ứng dụng web.', items:[skill('React','react'),skill('Vue','vuedotjs'),skill('Next.js','nextdotjs'),skill('Tailwind CSS','tailwindcss'),skill('Three.js','threedotjs'),skill('HTML5','html5'),skill('CSS3','css3')] },
  { title: 'Backend', note:'Xây API và tích hợp xác thực.', items:[skill('Node.js','nodedotjs'),skill('NestJS','nestjs'),skill('Flask','flask'),skill('Firebase Authentication','firebase')] },
  { title: 'Database', note:'Thiết kế, truy vấn và lưu dữ liệu ứng dụng.', items:[skill('PostgreSQL','postgresql'),skill('Cloud Firestore','firebase'),skill('SQLite','sqlite'),skill('Supabase','supabase')] },
  { title: 'Android & game', note:'Ứng dụng Android, camera và thử nghiệm 3D.', items:[skill('CameraX','camerax'),skill('Gradle','gradle')] },
  { title: 'Môi trường & công cụ', note:'Phát triển, quản lý mã và đóng gói.', items:[skill('Visual Studio Code','vscode'),skill('Android Studio','androidstudio'),skill('Git','git'),skill('GitHub','github'),skill('Vite','vite'),skill('Prisma','prisma')] },
]
