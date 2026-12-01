const nameLines = ['Thế', 'Phước'] as const

export const profile = {
  nameLines,
  name: nameLines.join(' '),
  fullName: 'Nguyễn Thế Phước',
  email: 'nguyenphuoc1328@gmail.com',
  phone: { display: '0353 069 285', tel: '+84353069285' },
  intro: 'Mình là sinh viên Công nghệ thông tin tại Đại học Thủ Dầu Một. Mình xây website, ứng dụng Android và game 2D.',
  github: 'https://github.com/Phuoc1234565',
  repositories: 'https://github.com/Phuoc1234565?tab=repositories',
}
