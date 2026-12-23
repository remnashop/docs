import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { appName, ogAccent } from './shared';

// The share card is drawn by Satori inside ImageResponse: flexbox and gradients only, no
// canvas, so the shader background is approximated with the same navy blobs over #111111.

const WIDTH = 1200;
const HEIGHT = 630;

// Satori's bundled font has no bold and no Inter; the site sets everything in Inter.
export async function ogFonts() {
  const dir = join(process.cwd(), 'lib/fonts');
  const [regular, bold] = await Promise.all([
    readFile(join(dir, 'Inter-Regular.ttf')),
    readFile(join(dir, 'Inter-Bold.ttf')),
  ]);

  return [
    { name: 'Inter', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: bold, weight: 700 as const, style: 'normal' as const },
  ];
}

function Logo({ size }: { size: number }) {
  const bars: [number, number, number][] = [
    [13.47, 36.64, 10.24],
    [21.97, 31.11, 21.51],
    [31.6, 23.12, 38.92],
    [39.79, 34.59, 14.54],
    [47.68, 30.8, 23.14],
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {bars.map(([x, y, height]) => (
        <rect
          key={x}
          x={x}
          y={y}
          width="2.25"
          height={height}
          rx="1.13"
          fill={ogAccent}
          stroke={ogAccent}
          strokeWidth="2.25"
        />
      ))}
      <path
        d="M31.699 1C42.389 1 51.0548 9.66586 51.0548 20.3557C51.0548 21.6001 50.0461 22.6088 48.8018 22.6088C47.5575 22.6088 46.5487 21.6001 46.5487 20.3557C46.5487 12.1545 39.9003 5.5061 31.699 5.5061C23.4978 5.5061 16.8494 12.1545 16.8494 20.3557C16.8494 21.6001 15.8406 22.6088 14.5963 22.6088C13.352 22.6088 12.3433 21.6001 12.3433 20.3557C12.3433 9.66586 21.0091 1 31.699 1Z"
        fill={ogAccent}
      />
    </svg>
  );
}

export function OgCard({
  title,
  description,
  footer,
}: {
  title: string;
  description?: string;
  footer: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '72px',
        fontFamily: 'Inter',
        color: '#e8ecfb',
        backgroundColor: '#111111',
        backgroundImage: [
          'radial-gradient(circle at 12% 0%, rgba(32, 48, 84, 0.9) 0%, rgba(17, 17, 17, 0) 55%)',
          'radial-gradient(circle at 100% 85%, rgba(22, 44, 58, 0.85) 0%, rgba(17, 17, 17, 0) 50%)',
          'radial-gradient(circle at 70% 30%, rgba(26, 24, 46, 0.7) 0%, rgba(17, 17, 17, 0) 45%)',
        ].join(', '),
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <Logo size={64} />
        <span style={{ fontSize: '38px', fontWeight: 700, letterSpacing: '-0.02em' }}>{appName}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <span
          style={{
            fontSize: title.length > 34 ? '68px' : '84px',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.035em',
          }}
        >
          {title}
        </span>
        {description ? (
          <span style={{ fontSize: '34px', lineHeight: 1.35, color: '#8b93b8' }}>{description}</span>
        ) : null}
      </div>

      {/* The hero's eyebrow pill: glass fill, hairline border, glowing accent dot. */}
      <div style={{ display: 'flex' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '12px 26px',
            borderRadius: '999px',
            border: '1.5px solid rgba(232, 236, 251, 0.12)',
            backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03))',
          }}
        >
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '12px',
              backgroundColor: ogAccent,
              boxShadow: `0 0 14px ${ogAccent}`,
            }}
          />
          <span style={{ fontSize: '28px', color: '#c4cae4' }}>{footer}</span>
        </div>
      </div>
    </div>
  );
}

export const ogSize = { width: WIDTH, height: HEIGHT };

// Satori can't shape Arabic script, and a Chinese font weighs megabytes: those images are in English.
export function ogLanguage(lang: string) {
  return lang === 'ru' ? 'ru' : 'en';
}
