// Toàn bộ nội dung chữ dạng danh sách nằm ở đây: sửa file này là trang đổi theo.

export const EMAIL = 'viethoang26122004@gmail.com'
export const GITHUB = 'https://github.com/viethoang261204'

export type Span = {
  name: string
  role: string
  logo: string
  kind: 'hoc' | 'lam'
  from: [number, number] // [năm, tháng]
  to: [number, number] | null // null = đến hiện tại
  note?: string
}

export const spans: Span[] = [
  { name: 'BKACAD', role: 'Lập trình máy tính', logo: 'bkacad.png', kind: 'hoc', from: [2022, 10], to: [2025, 12] },
  { name: 'Pearson BTEC', role: 'Kỹ thuật phần mềm', logo: 'btec.png', kind: 'hoc', from: [2022, 10], to: [2026, 6] },
  { name: 'MindX', role: 'Giảng viên lập trình', logo: 'mindx.png', kind: 'lam', from: [2024, 9], to: null },
  { name: 'Tecapro', role: 'Fresher Backend Developer', logo: 'tecapro.svg', kind: 'lam', from: [2024, 10], to: [2025, 12] },
  { name: 'Như Tín', role: 'Phát triển và quản trị website', logo: 'nhutin.png', kind: 'lam', from: [2025, 11], to: null },
  { name: 'OneSpace', role: 'Chuyên viên Academy, giảng viên online', logo: 'onespace-mark.svg', kind: 'lam', from: [2026, 1], to: null },
  { name: 'Fabrika', role: 'Chuyên viên R&D', logo: 'fabrika.png', kind: 'lam', from: [2026, 6], to: null },
  { name: 'Đại học Bách khoa Hà Nội', role: 'Điện tử – Viễn thông', logo: 'hust.png', kind: 'hoc', from: [2026, 9], to: null },
]

export const events = [
  { date: '22/08', name: 'ENJOY AI Asian Open', place: 'Hà Nội', note: 'Giải quốc tế, lần đầu tổ chức tại Việt Nam' },
  { date: '19/09', name: 'ENJOY AI Việt Nam', place: 'Đà Nẵng', note: 'Vòng miền Trung' },
  { date: '26/09', name: 'ENJOY AI Việt Nam', place: 'TP. Hồ Chí Minh', note: 'Vòng miền Nam' },
  { date: '27/09', name: 'ENJOY AI Online', place: 'Trực tuyến', note: 'Thi robot ảo 3D' },
  { date: '17/10', name: 'ENJOY AI Việt Nam', place: 'Hà Nội', note: 'Vòng miền Bắc' },
]

export const education = [
  { logo: 'hust.png', school: 'Đại học Bách khoa Hà Nội', major: 'Kỹ thuật Điện tử – Viễn thông', time: '9/2026 đến nay', result: 'Dự kiến tốt nghiệp 2028' },
  { logo: 'btec.png', school: 'Pearson BTEC Level 5 HND, BKACAD', major: 'Kỹ thuật phần mềm', time: '10/2022 – 6/2026', result: 'Tốt nghiệp 2026, xếp loại Pass' },
  { logo: 'bkacad.png', school: 'Học viện Công nghệ BKACAD, Trường CĐN Bách Khoa Hà Nội', major: 'Lập trình máy tính', time: '10/2022 – 12/2025', result: 'Tốt nghiệp 2025, xếp loại Giỏi' },
]

export const now = [
  { name: 'OneSpace', role: 'Chuyên viên Academy, giảng viên online', logo: 'onespace-mark.svg' },
  { name: 'Fabrika', role: 'Chuyên viên R&D', logo: 'fabrika.png' },
  { name: 'MindX', role: 'Giảng viên lập trình', logo: 'mindx.png' },
  { name: 'Như Tín', role: 'Phát triển và quản trị website', logo: 'nhutin.png' },
]

export const skills = [
  { group: 'Giáo dục STEM', items: ['Viết giáo trình', 'Kiểm duyệt nội dung', 'Dạy trực tiếp và online', 'Tổ chức cuộc thi robotics'] },
  { group: 'Robotics và mạch', items: ['WhalesBot', 'VEX GO, VEX IQ', 'LEGO SPIKE Essential', 'ESP32, Arduino'] },
  { group: 'Lập trình', items: ['Java Spring Boot', 'HTML, CSS, JavaScript', 'TypeScript, React', 'Python, MicroPython', 'Scratch, GameMaker'] },
  { group: 'Web và nội dung', items: ['Website, landing page, SEO', 'Hosting, server, triển khai', 'Tên miền, DNS, SSL', 'Phát triển kênh TikTok'] },
]

export const sites = [
  { domain: 'nhutin.com', img: 'web-nhutin', note: 'Trang chính của Như Tín' },
  { domain: 'thungxetudo.com', img: 'web-thungxetudo', note: 'Sàn tự đổ KEITH® WALKING FLOOR®' },
  { domain: 'santruot.com', img: 'web-santruot', note: 'Sàn tự đổ HALLCO® LIVE FLOOR®, Hòa Như Phúc' },
]

export const certs = [
  { name: 'Claude with the Anthropic API', by: 'Anthropic', img: 'cc-claude-api' },
  { name: 'Gemini Certified Educator', by: 'Google for Education, 27/12/2026', img: 'cc-gemini-educator' },
  { name: 'Technical Support Fundamentals', by: 'Google, Coursera, 14/8/2025', img: 'cc-google-support' },
  { name: 'Data Analytics Essentials', by: 'Cisco Networking Academy, 18/10/2023', img: 'cc-cisco-data' },
]
