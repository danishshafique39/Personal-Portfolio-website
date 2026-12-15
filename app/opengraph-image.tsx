import { ImageResponse } from 'next/og'

export const alt = 'Muhammad Danish Shafique, freelance developer for web apps and AI automations'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px', background: '#0f1a2b', color: '#ffffff', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ color: '#34d399', fontSize: 24, fontWeight: 700, letterSpacing: 3 }}>FREELANCE FULL-STACK DEVELOPER</div>
      <div style={{ fontSize: 62, lineHeight: 1.15, fontWeight: 700, maxWidth: 1050 }}>I build web apps and AI automations for UK and international businesses.</div>
      <div style={{ fontSize: 24, color: '#cbd5e1' }}>Muhammad Danish Shafique · 20+ projects · 5.0 on Fiverr</div>
    </div>,
    size,
  )
}
