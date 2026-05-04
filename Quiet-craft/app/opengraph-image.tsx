import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        background: '#0a0a0a',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '80px',
      }}
    >
      <p style={{ color: '#6b6b6b', fontSize: 18, letterSpacing: '0.15em', marginBottom: 16 }}>
        PERSONAL BRAND
      </p>
      <h1 style={{ color: '#ffffff', fontSize: 80, fontWeight: 300, lineHeight: 1.1, margin: 0 }}>
        Quiet Craft
      </h1>
      <p style={{ color: '#6b6b6b', fontSize: 22, marginTop: 24, fontWeight: 300 }}>
        Designed & built by Uzwal
      </p>
    </div>,
    size
  );
}
