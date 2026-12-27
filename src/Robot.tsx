import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

type V3 = [number, number, number]
const T = 0.07 // độ dày một tấm bìa
const BLUE = '#1580A8'
const YELLOW = '#F2BE1D'

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new THREE.CanvasTexture(el)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function kraft(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#C99F70'
  c.fillRect(0, 0, w, h)
  // vệt sóng mờ bên dưới lớp giấy mặt
  for (let x = 0; x < w; x += 8) {
    c.fillStyle = `rgba(110,72,34,${0.035 + (x % 16 ? 0.02 : 0)})`
    c.fillRect(x, 0, 3, h)
  }
  // sợi giấy
  for (let i = 0; i < 1500; i++) {
    c.fillStyle = Math.random() > 0.5 ? 'rgba(255,236,205,.13)' : 'rgba(84,52,22,.12)'
    c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 9, 1)
  }
}

function useMaterials() {
  return useMemo(() => {
    const face = canvasTexture(512, 512, (c) => kraft(c, 512, 512))
    const printed = canvasTexture(512, 512, (c) => {
      kraft(c, 512, 512)
      // ký hiệu "hướng lên trên" in trên thùng carton
      c.fillStyle = 'rgba(30,24,18,.86)'
      for (const x of [186, 326]) {
        c.beginPath()
        c.moveTo(x, 130); c.lineTo(x + 52, 205); c.lineTo(x + 20, 205); c.lineTo(x + 20, 330)
        c.lineTo(x - 20, 330); c.lineTo(x - 20, 205); c.lineTo(x - 52, 205)
        c.fill()
      }
      c.fillRect(120, 356, 272, 16)
    })
    const edge = canvasTexture(512, 32, (c) => {
      c.fillStyle = '#6F4A26'
      c.fillRect(0, 0, 512, 32)
      c.strokeStyle = '#D9B287'
      c.lineWidth = 5
      c.beginPath()
      for (let x = 0; x <= 512; x++) c.lineTo(x, 16 + Math.sin((x / 512) * Math.PI * 32) * 10)
      c.stroke()
      c.fillStyle = '#D9B287'
      c.fillRect(0, 0, 512, 5)
      c.fillRect(0, 27, 512, 5)
    })
    const pcb = canvasTexture(512, 320, (c) => {
      c.fillStyle = '#17232B'
      c.fillRect(0, 0, 512, 320)
      c.strokeStyle = '#2F4A57'
      c.lineWidth = 4
      for (let i = 0; i < 9; i++) {
        c.beginPath(); c.moveTo(270, 70 + i * 22); c.lineTo(330 + i * 12, 70 + i * 22); c.lineTo(370 + i * 12, 40 + i * 28); c.stroke()
      }
      c.fillStyle = '#D8B45A'
      for (let i = 0; i < 20; i++) for (const y of [14, 290]) c.fillRect(20 + i * 24, y, 12, 16)
    })
    const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.92, ...o })
    const f = std({ map: face })
    const p = std({ map: printed })
    const e = std({ map: edge })
    return {
      // thứ tự mặt của BoxGeometry: +x -x +y -y +z -z
      panel: [e, e, e, e, f, f],
      panelPrinted: [e, e, e, e, p, f],
      box: f, // hộp nhỏ gấp kín, không lộ cạnh sóng
      face: f,
      edge: e,
      blue: std({ color: BLUE, roughness: 0.45 }),
      yellow: std({ color: YELLOW, roughness: 0.45 }),
      dark: std({ color: '#191C1E', roughness: 0.6 }),
      metal: std({ color: '#C9CED0', roughness: 0.3, metalness: 0.7 }),
      pcb: std({ map: pcb, roughness: 0.5 }),
      led: new THREE.MeshStandardMaterial({ color: '#7FD4F0', emissive: '#38BEEA', emissiveIntensity: 2 }),
    }
  }, [])
}
type Mats = ReturnType<typeof useMaterials>

/** Nhóm dịch chuyển theo hướng `out` khi mô hình được tháo rời. */
function Part({ at, out, spin = [0, 0, 0], k, children }: { at: V3; out: V3; spin?: V3; k: RefObject<{ v: number }>; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(() => {
    const v = k.current.v
    ref.current?.position.set(at[0] + out[0] * v, at[1] + out[1] * v, at[2] + out[2] * v)
    ref.current?.rotation.set(spin[0] * v, spin[1] * v, spin[2] * v)
  })
  return <group ref={ref}>{children}</group>
}

function Screw({ m }: { m: Mats }) {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={m.yellow} castShadow><cylinderGeometry args={[0.12, 0.12, 0.05, 28]} /></mesh>
      <mesh material={m.yellow} position={[0, 0.05, 0]}><cylinderGeometry args={[0.055, 0.065, 0.06, 6]} /></mesh>
      {[0.07, 0.13, 0.19, 0.25].map((y, i) => (
        <mesh key={y} material={m.yellow} position={[0, -y, 0]}><cylinderGeometry args={[0.085 - i * 0.012, 0.05 - i * 0.008, 0.035, 20]} /></mesh>
      ))}
    </group>
  )
}

/** Hộp ghép từ 6 tấm bìa riêng biệt. */
function CardBox({ size: [w, h, d], m, k, gap = 0.5, front }: { size: V3; m: Mats; k: RefObject<{ v: number }>; gap?: number; front?: React.ReactNode }) {
  const P = ({ s, mat = m.panel }: { s: V3; mat?: THREE.Material[] }) => (
    <mesh material={mat} castShadow receiveShadow><boxGeometry args={s} /></mesh>
  )
  const H = Math.PI / 2
  return (
    <>
      <Part k={k} at={[0, 0, d / 2]} out={[0, 0, gap * 1.5]}>{front ?? <P s={[w, h, T]} />}</Part>
      <Part k={k} at={[0, 0, -d / 2]} out={[0, 0, -gap * 1.5]}><P s={[w, h, T]} /></Part>
      <Part k={k} at={[-w / 2 + T / 2, 0, 0]} out={[-gap, 0, 0]}><group rotation={[0, -H, 0]}><P s={[d - T, h, T]} mat={m.panelPrinted} /></group></Part>
      <Part k={k} at={[w / 2 - T / 2, 0, 0]} out={[gap, 0, 0]}><group rotation={[0, H, 0]}><P s={[d - T, h, T]} mat={m.panelPrinted} /></group></Part>
      <Part k={k} at={[0, h / 2 - T / 2, 0]} out={[0, gap * 0.7, 0]}><group rotation={[-H, 0, 0]}><P s={[w - T * 2, d - T, T]} /></group></Part>
      <Part k={k} at={[0, -h / 2 + T / 2, 0]} out={[0, -gap * 0.7, 0]}><group rotation={[H, 0, 0]}><P s={[w - T * 2, d - T, T]} /></group></Part>
    </>
  )
}

/** Mặt trước đầu robot: tấm bìa khoét hai mắt và miệng. */
function Face({ w, h, m }: { w: number; h: number; m: Mats }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => new THREE.Vector2(x, y)))
    for (const x of [-0.46, 0.46]) s.holes.push(new THREE.Path().absarc(x, 0.12, 0.23, 0, Math.PI * 2, true))
    const mouth = new THREE.Path()
    mouth.moveTo(-0.4, -0.3); mouth.lineTo(-0.4, -0.4); mouth.lineTo(0.4, -0.4); mouth.lineTo(0.4, -0.3)
    s.holes.push(mouth)
    const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false, curveSegments: 40 })
    g.translate(0, 0, -T / 2)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5)
    return g
  }, [w, h])
  return (
    <group>
      <mesh geometry={geo} material={[m.face, m.edge]} castShadow receiveShadow />
      <mesh position={[0, 0, -0.1]} material={m.dark}><planeGeometry args={[w * 0.86, h * 0.8]} /></mesh>
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} position={[x + 0.03, 0.1, -0.05]} material={m.led}><circleGeometry args={[0.085, 32]} /></mesh>
      ))}
    </group>
  )
}

function Strip({ len, m, holes = 2 }: { len: number; m: Mats; holes?: number }) {
  const geo = useMemo(() => {
    const r = 0.17
    const s = new THREE.Shape()
    s.absarc(0, 0, r, 0, Math.PI, false)
    s.absarc(0, -len, r, Math.PI, Math.PI * 2, false)
    for (let i = 0; i < holes; i++) s.holes.push(new THREE.Path().absarc(0, -(len * i) / (holes - 1), 0.075, 0, Math.PI * 2, true))
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: false, curveSegments: 24 })
    g.translate(0, 0, -0.045)
    return g
  }, [len, holes])
  return <mesh geometry={geo} material={m.blue} castShadow receiveShadow />
}

function Model({ k }: { k: RefObject<{ v: number }> }) {
  const m = useMaterials()
  useFrame(({ clock }) => {
    m.led.emissiveIntensity = clock.elapsedTime % 1 < 0.5 ? 2.2 : 0.5 // đúng nhịp 0,5 giây của bài đầu tiên trong Fabrika Studio
  })
  const S = [-1, 1]
  return (
    <group position={[0, 0, 0]}>
      {/* đầu */}
      <Part k={k} at={[0, 1.36, 0]} out={[0, 1.05, 0]}>
        <CardBox size={[2, 1.2, 1.3]} m={m} k={k} gap={0.36} front={<Face w={2} h={1.2} m={m} />} />
        {S.map((s) => (
          <Part key={s} k={k} at={[s * 1.03, 0.05, 0]} out={[s * 0.85, 0, 0]}><group rotation={[0, (s * Math.PI) / 2, 0]}><Screw m={m} /></group></Part>
        ))}
        <Part k={k} at={[0.55, 0.62, 0]} out={[0.1, 0.42, 0]} spin={[0, 0, -0.3]}>
          <mesh position={[0, 0.25, 0]} material={m.blue} castShadow><cylinderGeometry args={[0.035, 0.035, 0.5, 14]} /></mesh>
          <mesh position={[0, 0.54, 0]} material={m.yellow} castShadow><sphereGeometry args={[0.1, 24, 24]} /></mesh>
        </Part>
      </Part>
      {/* cổ */}
      <Part k={k} at={[0, 0.67, 0]} out={[0, 0.42, 0]}><mesh material={m.blue} castShadow><cylinderGeometry args={[0.3, 0.3, 0.22, 36]} /></mesh></Part>
      {/* thân */}
      <Part k={k} at={[0, -0.26, 0]} out={[0, -0.12, 0]}>
        <CardBox size={[1.6, 1.65, 1]} m={m} k={k} gap={0.42} />
        {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y]) => (
          <Part key={`${x}${y}`} k={k} at={[x * 0.62, y * 0.65, 0.56]} out={[x * 0.25, y * 0.15, 1.45]} spin={[0, 0, 2]}><Screw m={m} /></Part>
        ))}
        {/* mạch ESP32 */}
        <Part k={k} at={[0, 0.08, 0.58]} out={[0, 0, 1.15]}>
          <mesh material={m.pcb} castShadow><boxGeometry args={[1.02, 0.62, 0.05]} /></mesh>
          <mesh material={m.metal} position={[-0.2, 0, 0.05]} castShadow><boxGeometry args={[0.38, 0.38, 0.06]} /></mesh>
          <mesh material={m.metal} position={[0.48, 0.05, 0.05]}><boxGeometry args={[0.14, 0.17, 0.07]} /></mesh>
          <mesh material={m.led} position={[0.2, -0.14, 0.045]}><boxGeometry args={[0.07, 0.07, 0.04]} /></mesh>
        </Part>
      </Part>
      {/* tay */}
      {S.map((s) => (
        <Part key={s} k={k} at={[s * 0.88, 0.32, 0]} out={[s * 1.05, 0, 0]}>
          <group rotation={[s > 0 ? 0 : -0.25, 0, s > 0 ? 2.25 : -0.12]}>
            <group rotation={[0, Math.PI / 2, 0]}><Strip len={0.95} m={m} holes={3} /></group>
            <Part k={k} at={[s * 0.06, -1.08, 0]} out={[0, -0.35, 0]}>
              <mesh material={m.box} castShadow><boxGeometry args={[0.32, 0.34, 0.36]} /></mesh>
            </Part>
          </group>
          <Part k={k} at={[s * 0.07, 0, 0]} out={[s * 0.45, 0, 0]}><group rotation={[0, (s * Math.PI) / 2, 0]}><Screw m={m} /></group></Part>
        </Part>
      ))}
      {/* chân */}
      {S.map((s) => (
        <Part key={s} k={k} at={[s * 0.42, -1.4, 0.02]} out={[s * 0.3, -0.62, 0]}>
          <mesh material={m.box} castShadow receiveShadow><boxGeometry args={[0.44, 0.62, 0.46]} /></mesh>
          <Part k={k} at={[0, -0.4, 0.1]} out={[0, -0.28, 0.1]}>
            <mesh material={m.box} castShadow receiveShadow><boxGeometry args={[0.62, 0.2, 0.86]} /></mesh>
          </Part>
        </Part>
      ))}
    </group>
  )
}

function Rig({ k, children }: { k: RefObject<{ v: number }>; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const aim = useRef({ x: 0.08, y: -0.48 })
  const el = useThree((s) => s.gl.domElement)
  useEffect(() => {
    let last: { x: number; y: number } | null = null
    const down = (e: PointerEvent) => { last = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!last) return
      aim.current.y += (e.clientX - last.x) * 0.009
      if (e.pointerType === 'mouse') aim.current.x = THREE.MathUtils.clamp(aim.current.x + (e.clientY - last.y) * 0.005, -0.25, 0.6)
      last = { x: e.clientX, y: e.clientY }
    }
    const up = () => { last = null }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
    }
  }, [el])
  useFrame((_, dt) => {
    const g = ref.current!
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, aim.current.y, 7, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, aim.current.x, 7, dt)
    g.scale.setScalar(1 - k.current.v * 0.4) // thu nhỏ để mọi mảnh vẫn nằm trong khung
  })
  return <group ref={ref} rotation={[0.08, -0.48, 0]}>{children}</group>
}

export default function Robot({ apart, active, still }: { apart: boolean; active: boolean; still: boolean }) {
  const k = useRef({ v: still ? 0 : 1 })
  const first = useRef(true)
  useEffect(() => {
    const t = gsap.to(k.current, {
      v: apart ? 1 : 0,
      duration: still ? 0 : first.current ? 2 : 1.1,
      delay: first.current && !still ? 0.5 : 0,
      ease: 'power3.inOut',
    })
    first.current = false
    return () => { t.kill() }
  }, [apart, still])
  return (
    <Canvas shadows dpr={[1, window.innerWidth < 700 ? 1.6 : 2]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0.35, 10.6], fov: 30 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 7, 6]} intensity={2.3} castShadow shadow-mapSize={window.innerWidth < 700 ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-4, 4, 4, -4, 0.1, 20]} />
      </directionalLight>
      <Environment resolution={64}>
        <Lightformer intensity={1.6} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer intensity={0.8} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 5, 1]} />
      </Environment>
      <Rig k={k}><Model k={k} /></Rig>
      <ContactShadows position={[0, -1.94, 0]} opacity={0.42} scale={9} blur={2.2} far={3} color="#2A2118" />
    </Canvas>
  )
}
