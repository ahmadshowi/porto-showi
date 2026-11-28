import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { siteTitle } from '@/lib/site'

export const alt = siteTitle
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const accent = '#e8ff47'

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/images/showi.jpg'))
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#070707',
          backgroundImage:
            'linear-gradient(rgba(232,255,71,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(232,255,71,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          padding: '72px 80px',
          fontFamily: 'monospace',
          color: '#e8e8e8',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -160,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: 'rgba(232,255,71,0.14)',
            filter: 'blur(120px)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, letterSpacing: 6, color: '#888' }}>
            <div style={{ width: 48, height: 2, background: accent }} />
            PORTFOLIO
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, letterSpacing: -2, display: 'flex' }}>
              Ahmad Showi<span style={{ color: accent }}>.</span>
            </div>
            <div style={{ fontSize: 40, color: accent, marginTop: 24, display: 'flex' }}>System Analyst</div>
            <div style={{ fontSize: 26, color: '#888', marginTop: 20, display: 'flex' }}>
              Business Analysis · System Analysis · Full-Stack Development
            </div>
          </div>

          <div style={{ display: 'flex', fontSize: 22, color: '#888' }}>porto-showi.vercel.app</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginLeft: 48 }}>
          <div
            style={{
              display: 'flex',
              padding: 10,
              border: `2px solid ${accent}`,
              boxShadow: '0 0 60px rgba(232,255,71,0.25)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} width={300} height={380} style={{ objectFit: 'cover' }} alt="" />
          </div>
        </div>
      </div>
    ),
    size,
  )
}
