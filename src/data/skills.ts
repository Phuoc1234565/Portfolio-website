const icons = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' })
function skill(name: string, icon: string) {
  return { name, icon: icons['../assets/tech/' + icon + '.svg'] }
}

export const skills = [
  { title: 'Ngôn ngữ', items: [skill('JavaScript', 'javascript'), skill('Java', 'java'), skill('Python', 'python'), skill('C#', 'csharp')] },
  { title: 'Frontend', items: [skill('HTML5','html5'), skill('CSS3','css3')] },
  { title: 'Backend & dữ liệu', items: [skill('SQLite','sqlite'), skill('Flask', 'flask'), skill('ASP.NET Core', 'dotnetcore')] },
  { title: 'Android & game', items: [skill('CameraX','camerax')] },
  { title: 'Công cụ', items: [skill('Android Studio','androidstudio'), skill('Gradle', 'gradle'), skill('Git', 'git'), skill('GitHub', 'github')] },
]
