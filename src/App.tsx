import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { EMAIL, GITHUB, certs, education, events, now, sites, skills } from './data'
import Timeline from './Timeline'

gsap.registerPlugin(ScrollTrigger, useGSAP)
const Robot = lazy(() => import('./Robot'))

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const img = (n: string) => `./img/${n}.webp`
/** Ảnh lớn có thêm bản 800px cho điện thoại. */
const big = (n: string, w: number, sizes: string) => ({ src: img(n), srcSet: `${img(n + '-800')} 800w, ${img(n)} ${w}w`, sizes })

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="out" href={href} target="_blank" rel="noreferrer">
      {children}
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
    </a>
  )
}

function Hero() {
  const [apart, setApart] = useState(false)
  const [active, setActive] = useState(true)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return (
    <header className="hero" ref={ref} id="top">
      <h1><span>Nguyễn Minh</span> <span>Việt Hoàng</span></h1>
      <div className="hero-canvas" role="img" aria-label="Mô hình 3D robot ghép từ bìa carton, khớp nối nhựa và một mạch ESP32">
        <Suspense fallback={null}><Robot apart={apart} active={active} still={still} /></Suspense>
      </div>
      <p className="hero-say">Giáo trình STEM, giải đấu robotics và phần mềm cho lớp học.</p>
      <div className="hero-tools">
        <button type="button" onClick={() => setApart((v) => !v)}>{apart ? 'Lắp lại' : 'Tháo rời'}</button>
        <span>Kéo để xoay robot</span>
      </div>
      <ul className="hero-now" aria-label="Công việc hiện tại">
        {now.map((n) => (
          <li key={n.name}><img src={`./logo/${n.logo}`} alt="" /><div><strong>{n.name}</strong><span>{n.role}</span></div></li>
        ))}
      </ul>
    </header>
  )
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (still) return
    const lenis = new Lenis({ anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  useGSAP(() => {
    if (still) return
    gsap.from('.bar', { scaleX: 0, duration: 1.1, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.gantt', start: 'top 75%' } })
    gsap.fromTo('.asian img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.asian', scrub: true } })
  }, { scope: root })

  return (
    <div ref={root}>
      <a className="skip" href="#cong-viec">Đến nội dung chính</a>
      <nav className="nav" aria-label="Điều hướng chính">
        <div>
          <a href="#cong-viec">Công việc</a>
          <a href="#enjoy-ai">ENJOY AI</a>
          <a href="#tiktok">TikTok</a>
          <a href="#ky-nang">Kỹ năng</a>
          <a href="#hoc-van">Học vấn</a>
        </div>
        <a href="#lien-he">Liên hệ</a>
      </nav>
      <Hero />

      <main>
        <section className="intro wrap">
          <img src={img('chan-dung')} width="216" height="282" alt="Chân dung Nguyễn Minh Việt Hoàng" />
          <div>
            <p className="lead">
              Góp phần thúc đẩy giáo dục STEM tại Việt Nam bằng những chương trình học ứng dụng, nơi học sinh tự tay làm ra sản phẩm.
            </p>
            <p>Xuất phát từ lập trình backend, hiện học Điện tử – Viễn thông tại Đại học Bách khoa Hà Nội.</p>
          </div>
        </section>

        <section className="wrap block" id="cong-viec">
          <h2>Vừa học, vừa dạy, vừa làm</h2>
          <Timeline />
        </section>

        <section className="wrap block onespace" id="onespace">
          <div className="split">
            <div>
              <img className="logo-l" src="./logo/onespace.png" width="150" alt="OneSpace" />
            </div>
            <div>
              <h2>Chương trình Robotics và STEM cho trường công lập và quốc tế</h2>
              <p className="lead">Phát triển và xây dựng chương trình học thuật cho nhiều trường công lập và quốc tế: Vinschool, Dwight, …</p>
              <p>Viết giáo trình, xây dựng và kiểm duyệt nội dung các bộ môn STEM, tổ chức cuộc thi trong nước và quốc tế, trực tiếp giảng dạy các lớp online và club tại các trường: THCS Vinschool Ocean Park, THCS Đoàn Thị Điểm.</p>
              <p className="when">Chuyên viên Academy toàn thời gian từ 1/2026, kiêm giảng viên online và club</p>
            </div>
          </div>
          <div className="lab">
            <img src={img('lab-bando')} width="1200" height="750" loading="lazy" alt="OneSpace Lab: bản đồ bài học Python dạng các hành tinh" />
            <img src={img('lab-code')} width="1200" height="750" loading="lazy" alt="OneSpace Lab: màn hình viết và chạy Python trong trình duyệt" />
            <div>
              <h3>OneSpace Lab</h3>
              <p>Ứng dụng ôn Python cho học sinh khoảng lớp 5 đến lớp 8. Mỗi bài là một hành tinh: ôn tập, viết code chạy ngay trong trình duyệt, rồi đấu trùm.</p>
              <Out href="https://viethoang261204.github.io/OneSpaceLab/">Dùng thử</Out>
            </div>
          </div>
        </section>

        <section className="enjoy" id="enjoy-ai">
          <figure className="asian">
            <div><img {...big('asian-open', 2000, '100vw')} width="2000" height="1333" loading="lazy" alt="Các đoàn thí sinh trên sân khấu ENJOY AI Asian Open 2026" /></div>
            <figcaption className="wrap">ENJOY AI Asian Open 2026. Ảnh: BTC, đăng trên Hoa Học Trò – Tiền Phong</figcaption>
          </figure>
          <div className="wrap">
            <div className="enjoy-head">
              <h2>Thành viên Ban tổ chức ENJOY AI Việt Nam 2026</h2>
              <p className="lead">Mùa giải 2026 có 1.873 học sinh dự thi trong nước. Riêng Asian Open đón gần 450 thí sinh từ 7 quốc gia và vùng lãnh thổ.</p>
            </div>
            <div className="enjoy-body">
              <ol className="events">
                {events.map((e) => (
                  <li key={e.date}>
                    <time dateTime={`2026-${e.date.split('/').reverse().join('-')}`}>{e.date}</time>
                    <div><strong>{e.name}</strong><span>{e.note}</span></div>
                    <b>{e.place}</b>
                  </li>
                ))}
              </ol>
              <div className="enjoy-pics">
                <figure>
                  <img {...big('viet-nam-da-nang', 1400, '(max-width: 900px) 100vw, 40vw')} width="1400" height="933" loading="lazy" alt="Thí sinh và ban tổ chức chụp ảnh chung tại ENJOY AI Việt Nam 2026" />
                  <figcaption>ENJOY AI Việt Nam 2026 tại Đà Nẵng. Ảnh: BTC / Hoa Học Trò</figcaption>
                </figure>
                <figure>
                  <img src={img('onespace-vinh-danh')} width="1286" height="965" loading="lazy" alt="Bằng vinh danh Nhân viên xuất sắc quý III năm 2026 của OneSpace, Nguyễn Minh Việt Hoàng, vai trò Academy" />
                  <figcaption>Nhân viên xuất sắc quý III/2026 tại OneSpace.</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="fabrika" id="fabrika">
          <div className="flute" aria-hidden="true" />
          <div className="wrap">
            <div className="fabrika-top">
              <div className="fabrika-copy">
                <img className="fabrika-logo" src="./logo/fabrika.png" width="72" height="72" alt="Logo Fabrika" />
                <h2>Fabrika: bìa giấy biết chạy code</h2>
                <p className="lead">Xây dựng dự án từ bộ kit cắt ghép bìa giấy kết hợp mạch điện tử ESP32 và Arduino, để mô hình dựng xong là lập trình được.</p>
                <p>Học sinh cắt bìa, nối bằng khớp nhựa, bắt vít tay rồi lập trình cho chính mô hình vừa dựng. Công việc đi từ ý tưởng dự án, giáo trình đến quá trình bán sản phẩm.</p>
                <p className="when">Chuyên viên R&amp;D, làm từ xa, từ 6/2026</p>
              </div>
              <figure>
                <img src={img('kit-bia-giay')} width="853" height="1280" loading="lazy" alt="Bộ kit cắt ghép bìa giấy: khớp nối vàng và xanh, vít nhựa, dao cắt bìa an toàn và găng tay" />
                <figcaption>Bộ kit gồm khớp nối, vít nhựa, dụng cụ cắt bìa và găng tay chống cắt.</figcaption>
              </figure>
            </div>
            <div className="studio">
              <img src={img('fabrika-studio')} width="1800" height="1125" loading="lazy" alt="Giao diện Fabrika Studio với các khối lệnh điều khiển đèn RGB trên mạch ESP32-S3" />
              <div>
                <h3>Fabrika Studio</h3>
                <p>Phần mềm lập trình dành cho mạch ESP32-S3 của Fabrika, chạy trên Windows và macOS.</p>
                <dl>
                  <div><dt>Lập trình</dt><dd>Khối lệnh, Python, C</dd></div>
                  <div><dt>Kết nối</dt><dd>USB hoặc Bluetooth LE</dd></div>
                </dl>
                <Out href={`${GITHUB}/Fabrika-Studio`}>Xem mã nguồn</Out>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap block more">
          <article className="split">
            <div><img className="logo-l" src="./logo/mindx.png" width="150" alt="MindX Tech & AI School" /></div>
            <div>
              <h2>Dạy STEM và lập trình tại MindX</h2>
              <p className="lead">Lớp học cho học sinh từ 6 đến 18 tuổi, từ lắp robot đầu tiên đến tự làm game.</p>
              <ul className="tools">
                <li><strong>VEX GO</strong>Lắp ráp và lập trình robot</li>
                <li><strong>VEX IQ</strong>Robotics nâng cao</li>
                <li><strong>Scratch</strong>Tư duy lập trình bằng khối lệnh</li>
                <li><strong>GameMaker</strong>Thiết kế và lập trình game</li>
                <li><strong>Python Basic</strong>Lập trình Python cơ bản</li>
                <li><strong>Web Dev</strong>Làm web với HTML, CSS</li>
              </ul>
              <figure className="class-pics">
                <img {...big('mindx-kem-hoc-vien', 1600, '(max-width: 900px) 100vw, 70vw')} width="2048" height="944" loading="lazy" alt="Giảng viên ngồi cạnh hướng dẫn học viên lập trình trên laptop tại MindX" />
                <img {...big('mindx-lop-hoc', 1600, '(max-width: 900px) 50vw, 35vw')} width="2048" height="1536" loading="lazy" alt="Toàn cảnh một lớp lập trình tại MindX" />
                <img {...big('mindx-hoc-vien', 1600, '(max-width: 900px) 50vw, 35vw')} width="2048" height="1536" loading="lazy" alt="Giảng viên chụp ảnh cùng hai học viên nhận quà tại quầy lễ tân MindX" />
                <figcaption>Lớp lập trình và học viên tại MindX.</figcaption>
              </figure>
              <p className="when">Giảng viên bán thời gian, từ 9/2024</p>
            </div>
          </article>

          <article className="split">
            <div><img className="logo-l" src="./logo/tecapro.svg" width="130" alt="Tecapro" /></div>
            <div>
              <h2>Backend Java Spring Boot tại Tecapro</h2>
              <ul className="projects">
                <li>
                  <h3>Hệ thống quản lý triển khai hợp đồng (TCM)</h3>
                  <p>Phát triển và bảo trì hệ thống, chỉnh sửa và bổ sung chức năng theo yêu cầu của khách hàng.</p>
                  <span>3/2025 – 12/2025</span>
                </li>
                <li>
                  <h3>Hệ thống kiểm soát tài sản (ICMS)</h3>
                  <p>Tham gia phát triển backend cho hệ thống của Ủy ban Kiểm tra Trung ương Đảng.</p>
                  <span>9/2025 – 12/2025</span>
                </li>
              </ul>
              <p className="when">Fresher Backend Developer, 10/2024 – 12/2025</p>
            </div>
          </article>

          <article className="split">
            <div><img className="logo-l" src="./logo/nhutin.png" width="170" alt="Như Tín" /></div>
            <div>
              <h2>Phát triển và quản trị website cho Như Tín</h2>
              <p className="lead">Phụ trách cả ba website: phát triển, landing page, SEO, hosting, tên miền, DNS, SSL, triển khai và xử lý sự cố.</p>
              <ul className="sites">
                {sites.map((w) => (
                  <li key={w.domain}>
                    <a href={`https://${w.domain}`} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true"><img src={img(w.img)} width="1200" height="694" loading="lazy" alt="" /></a>
                    <Out href={`https://${w.domain}`}>{w.domain}</Out>
                    <span>{w.note}</span>
                  </li>
                ))}
              </ul>
              <p className="when">IT Outsource, từ 11/2025</p>
            </div>
          </article>
        </section>

        <section className="tiktok" id="tiktok">
          <div className="wrap">
            <div className="tt-top">
              <figure>
                <img {...big('david-minh-nhat', 1300, '(max-width: 900px) 100vw, 40vw')} width="1300" height="1733" loading="lazy" alt="Việt Hoàng và David Minh Nhật ngồi cạnh nhau, cùng giơ ngón cái" />
                <figcaption>Làm việc cùng Hot TikToker David Minh Nhật.</figcaption>
              </figure>
              <div>
                <h2>Phát triển kênh TikTok, đỉnh điểm lên tới 60K follow</h2>
                <p className="lead">Kênh @urmemeismine đăng “Bản cập nhật trái đất” mỗi ngày: một định dạng cố định, nội dung mới theo ngày.</p>
                <p>Kinh nghiệm phát triển kênh và làm việc với người nổi tiếng, trong đó có Hot TikToker David Minh Nhật.</p>
                <dl className="nums">
                  <div><dt>Tổng lượt xem</dt><dd>13,8 triệu</dd></div>
                  <div><dt>Bài xem nhiều nhất</dt><dd>1,6 triệu</dd></div>
                  <div><dt>Lượt thích</dt><dd>636,7K</dd></div>
                </dl>
                <Out href="https://www.tiktok.com/@urmemeismine">Xem kênh</Out>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap block skills" id="ky-nang">
          <h2>Kỹ năng</h2>
          <div className="vibe">
            <h3>Vibe coding</h3>
            <p className="lead">Dùng công cụ AI như Claude Code để đi nhanh từ ý tưởng đến bản chạy được: mô tả bài toán, để AI viết, đọc lại, chạy thử và sửa đến khi dùng được.</p>
          </div>
          <dl>
            {skills.map((k) => <div key={k.group}><dt>{k.group}</dt>{k.items.map((x) => <dd key={x}>{x}</dd>)}</div>)}
          </dl>
        </section>

        <section className="wrap block edu-sec" id="hoc-van">
          <h2>Học vấn và chứng chỉ</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.school}>
                <div className="edu-logo"><img src={`./logo/${e.logo}`} alt="" /></div>
                <div><h3>{e.major}</h3><p>{e.school}</p></div>
                <p>{e.time}<br />{e.result}</p>
              </li>
            ))}
          </ul>
          <ul className="certs">
            {certs.map((c) => (
              <li key={c.img}>
                <a href={img(c.img)} target="_blank" rel="noreferrer">
                  <img src={img(c.img + '-640')} width="640" height="495" loading="lazy" alt={`Chứng chỉ ${c.name}`} />
                  <strong>{c.name}</strong>
                </a>
                {c.by}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot" id="lien-he">
        <div className="flute" aria-hidden="true" />
        <div className="wrap">
          <h2>Cần người làm giáo trình, tổ chức giải hoặc viết phần mềm cho lớp học?</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p><Out href={GITHUB}>GitHub</Out><Out href="https://web.facebook.com/viethoangminhnguyen">Facebook</Out><span>Hà Nội, Việt Nam</span></p>
        </div>
      </footer>
    </div>
  )
}
