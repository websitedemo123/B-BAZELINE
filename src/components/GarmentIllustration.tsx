import { GarmentShape } from '../types';

interface GarmentIllustrationProps {
  shape: GarmentShape;
  colorHex: string;
  label?: string;
  className?: string;
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.72;
}

export function GarmentIllustration({
  shape,
  colorHex,
  label,
  className = '',
}: GarmentIllustrationProps) {
  const light = isLightHex(colorHex);
  const isFormal = shape === 'formal-shirt';
  const stroke = light ? '#52525B' : 'rgba(255,255,255,0.28)';
  const outline = light ? '#3F3F46' : '#111111';
  const detail = light ? '#71717A' : 'rgba(255,255,255,0.5)';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
        isFormal
          ? 'bg-gradient-to-b from-[#8A8B91] via-[#7A7B81] to-[#696A70]'
          : 'bg-gradient-to-b from-[#D2B69E] via-[#C6A78C] to-[#B7967A]'
      } ${className}`}
    >
      {/* Studio subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.18),transparent_68%)]" />

      <svg
        viewBox="0 0 300 360"
        className="relative z-10 h-[86%] w-[86%] drop-shadow-[0_18px_28px_rgba(17,17,17,0.22)]"
        aria-label={label || 'Studio garment preview'}
        role="img"
      >
        {shape === 'drop-shoulder' && (
          <g>
            <path
              d="M104 54 C118 68 182 68 196 54 L244 74 L272 132 L240 152 L222 114 L222 292 L78 292 L78 114 L60 152 L28 132 L56 74 Z"
              fill={colorHex}
              stroke={outline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M104 54 C118 76 182 76 196 54"
              fill="none"
              stroke={stroke}
              strokeWidth="2.8"
            />
            <line x1="78" y1="114" x2="64" y2="78" stroke={stroke} strokeWidth="1.2" />
            <line x1="222" y1="114" x2="236" y2="78" stroke={stroke} strokeWidth="1.2" />
            <line x1="78" y1="282" x2="222" y2="282" stroke={stroke} strokeWidth="1.1" strokeDasharray="3 2" />
          </g>
        )}

        {(shape === 'overshirt' || shape === 'formal-shirt') && (
          <g>
            <path
              d="M110 42 L150 56 L190 42 L236 62 L264 236 L236 244 L220 124 L220 308 L80 308 L80 124 L64 244 L36 236 L64 62 Z"
              fill={colorHex}
              stroke={outline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M110 42 L126 68 L150 58 L174 68 L190 42" fill="none" stroke={stroke} strokeWidth="1.8" />
            <line x1="150" y1="58" x2="150" y2="308" stroke={stroke} strokeWidth="1.3" />
            {shape === 'overshirt' && (
              <>
                <rect x="93" y="108" width="42" height="50" rx="2" fill="none" stroke={stroke} strokeWidth="1.4" />
                <path d="M93 122 L114 130 L135 122" fill="none" stroke={stroke} strokeWidth="1.2" />
                <rect x="165" y="108" width="42" height="50" rx="2" fill="none" stroke={stroke} strokeWidth="1.4" />
                <path d="M165 122 L186 130 L207 122" fill="none" stroke={stroke} strokeWidth="1.2" />
              </>
            )}
            <circle cx="150" cy="84" r="2.6" fill={detail} />
            <circle cx="150" cy="126" r="2.6" fill={detail} />
            <circle cx="150" cy="168" r="2.6" fill={detail} />
            <circle cx="150" cy="210" r="2.6" fill={detail} />
            <circle cx="150" cy="252" r="2.6" fill={detail} />
          </g>
        )}

        {shape === 'cuban-shirt' && (
          <g>
            <path
              d="M108 48 L150 68 L192 48 L240 72 L262 134 L230 148 L214 110 L214 298 L86 298 L86 110 L70 148 L38 134 L60 72 Z"
              fill={colorHex}
              stroke={outline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M108 48 L134 92 L150 70 L166 92 L192 48" fill="none" stroke={stroke} strokeWidth="1.6" />
            <line x1="150" y1="70" x2="150" y2="298" stroke={stroke} strokeWidth="1.2" />
            <circle cx="150" cy="108" r="2.5" fill={detail} />
            <circle cx="150" cy="150" r="2.5" fill={detail} />
            <circle cx="150" cy="192" r="2.5" fill={detail} />
          </g>
        )}

        {(shape === 'panjabi' || shape === 'katua') && (
          <g>
            <path
              d={
                shape === 'panjabi'
                  ? 'M116 38 C134 45 166 45 184 38 L232 60 L256 244 L230 250 L216 120 L216 324 L84 324 L84 120 L70 250 L44 244 L68 60 Z'
                  : 'M112 44 C132 50 168 50 188 44 L236 68 L258 140 L228 152 L214 114 L214 300 L86 300 L86 114 L72 152 L42 140 L64 68 Z'
              }
              fill={colorHex}
              stroke={outline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M116 38 C132 54 168 54 184 38 L184 52 C168 66 132 66 116 52 Z"
              fill={colorHex}
              stroke={stroke}
              strokeWidth="1.4"
            />
            <rect x="142" y="60" width="16" height="92" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" />
            <circle cx="150" cy="80" r="2.5" fill={detail} />
            <circle cx="150" cy="106" r="2.5" fill={detail} />
            <circle cx="150" cy="132" r="2.5" fill={detail} />
          </g>
        )}

        {shape === 'trousers' && (
          <g>
            <path
              d="M96 36 L204 36 L218 320 L168 320 L150 144 L132 320 L82 320 Z"
              fill={colorHex}
              stroke={outline}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <line x1="96" y1="54" x2="204" y2="54" stroke={stroke} strokeWidth="1.4" />
            <line x1="150" y1="54" x2="150" y2="116" stroke={stroke} strokeWidth="1.2" />
            <circle cx="160" cy="45" r="2.5" fill={detail} />
            <line x1="120" y1="68" x2="108" y2="312" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
            <line x1="180" y1="68" x2="192" y2="312" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}
      </svg>
    </div>
  );
}
