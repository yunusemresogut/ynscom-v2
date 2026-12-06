import { memo, useId } from "react";
import { CATEGORY_PALETTES, type CategoryId } from "./categoryPalette";

// Quizircle uygulamasındaki kategori figürleri (components/CategoryArt.tsx) web SVG'sine aktarıldı.
// Çizimler uygulamayla aynı kalmalı: orada değişirse buraya da taşı.

/** Figür tonları: koyudan açığa */
export type ArtTones = {
  /** Gölge ve koyu parçalar */
  deep: string;
  /** Nesnenin ana gövdesi */
  base: string;
  /** Açık yüzeyler, desenler */
  pale: string;
  /** Parlama ve en açık detay */
  white: string;
};

type ArtProps = ArtTones & { uid: string };

/**
 * Kategori figürleri: 120×120 tuvalde, tek ışık yönüyle (sol üstten) hacimli düz çizimler.
 * Her nesnede gövde + sağ altta gölge + sol üstte parlama + zemin gölgesi vardır.
 * Karonun sağ alt köşesinden taşacak şekilde tasarlandı; sol üst taraf yazıya boş bırakılır.
 */

export function mixHex(a: string, b: string, t: number): string {
  const pa = a.replace('#', '');
  const pb = b.replace('#', '');
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  const out = [0, 2, 4].map((i) =>
    Math.round(channel(pa, i) + (channel(pb, i) - channel(pa, i)) * t)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${out.join('')}`;
}

/** Dört köşeli parıltı */
function sparklePath(cx: number, cy: number, r: number): string {
  return `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`;
}

function Sparkles({ white, points }: { white: string; points: [number, number, number][] }) {
  return (
    <>
      {points.map(([x, y, r]) => (
        <path key={`${x}-${y}`} d={sparklePath(x, y, r)} fill={white} />
      ))}
    </>
  );
}

/** Zemin gölgesi */
function GroundShadow({ deep, cx, cy, rx }: { deep: string; cx: number; cy: number; rx: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.16} fill={deep} opacity={0.35} />;
}

/** Yuvarlak nesnenin sağ altına düşen hilal gölge */
function sphereShadePath(cx: number, cy: number, r: number): string {
  const ox = cx - r * 0.28;
  const oy = cy - r * 0.3;
  const ir = r * 1.02;
  return (
    `M${cx - r - 4} ${cy - r - 4} H${cx + r + 4} V${cy + r + 4} H${cx - r - 4} Z ` +
    `M${ox - ir} ${oy} A${ir} ${ir} 0 1 0 ${ox + ir} ${oy} A${ir} ${ir} 0 1 0 ${ox - ir} ${oy} Z`
  );
}

function GeneralArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-globe`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <circle cx={62} cy={60} r={38} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={62} cy={110} rx={30} />
      {/* Halkanın arka yarısı */}
      <g transform="rotate(-20 62 60)">
        <path d="M6 60 A56 16 0 0 1 118 60" stroke={white} strokeOpacity={0.45} strokeWidth={5} fill="none" />
      </g>
      <circle cx={62} cy={60} r={38} fill={base} />
      <g clipPath={`url(#${clip})`}>
        <path d="M30 40 C38 28 56 26 62 34 C66 40 58 46 52 47 C46 48 47 56 40 58 C33 60 27 52 30 40 Z" fill={pale} />
        <path d="M66 58 C74 54 86 56 89 64 C92 72 84 84 74 86 C66 88 64 80 66 74 C67 68 60 62 66 58 Z" fill={pale} />
        <path d="M74 26 C80 24 88 28 87 33 C86 37 79 37 75 34 C72 32 70 27 74 26 Z" fill={pale} />
        <path d="M26 70 C30 68 36 72 35 77 C34 81 29 80 27 77 Z" fill={pale} />
        <path d={sphereShadePath(62, 60, 38)} fill={deep} opacity={0.32} fillRule="evenodd" />
      </g>
      <path d="M36 46 A30 30 0 0 1 50 31" stroke={white} strokeOpacity={0.75} strokeWidth={5} strokeLinecap="round" fill="none" />
      {/* Halkanın ön yarısı */}
      <g transform="rotate(-20 62 60)">
        <path d="M6 60 A56 16 0 0 0 118 60" stroke={white} strokeWidth={5} strokeLinecap="round" fill="none" />
      </g>
      <circle cx={112} cy={41} r={5} fill={white} />
      <Sparkles white={white} points={[[20, 18, 7], [104, 98, 5]]} />
    </>
  );
}

function HistoryArt({ deep, base, pale, white }: ArtProps) {
  const columns = [24, 44, 64, 84];
  return (
    <>
      <GroundShadow deep={deep} cx={60} cy={112} rx={50} />
      <rect x={8} y={98} width={104} height={11} rx={3} fill={deep} />
      <rect x={15} y={89} width={90} height={10} rx={3} fill={base} />
      <rect x={15} y={96} width={90} height={3} fill={deep} opacity={0.25} />
      <rect x={17} y={90} width={60} height={2.5} rx={1.25} fill={white} opacity={0.55} />
      {columns.map((x) => (
        <g key={x}>
          <rect x={x} y={52} width={12} height={37} fill={base} />
          <rect x={x + 8} y={52} width={4} height={37} fill={deep} opacity={0.3} />
          <rect x={x + 2.5} y={55} width={2.5} height={31} rx={1.25} fill={white} opacity={0.55} />
          <rect x={x - 3} y={47} width={18} height={6} rx={2} fill={pale} />
          <rect x={x - 2} y={85} width={16} height={5} rx={2} fill={pale} />
        </g>
      ))}
      <rect x={12} y={38} width={96} height={10} rx={2.5} fill={base} />
      <rect x={12} y={45} width={96} height={3} fill={deep} opacity={0.28} />
      <path d="M8 39 L60 10 L112 39 Z" fill={base} strokeLinejoin="round" />
      <path d="M28 35 L60 18 L92 35 Z" fill={deep} opacity={0.3} />
      <circle cx={60} cy={29} r={4} fill={pale} />
      <path d="M13 36 L60 10" stroke={white} strokeOpacity={0.7} strokeWidth={3.5} strokeLinecap="round" />
      <Sparkles white={white} points={[[108, 18, 6]]} />
    </>
  );
}

function TechnologyArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-robot`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect x={22} y={28} width={76} height={70} rx={24} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={60} cy={112} rx={34} />
      <line x1={60} y1={30} x2={60} y2={15} stroke={deep} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={60} cy={12} r={7} fill={pale} />
      <circle cx={57.5} cy={9.5} r={2.2} fill={white} />
      <rect x={12} y={52} width={14} height={24} rx={6} fill={deep} />
      <rect x={94} y={52} width={14} height={24} rx={6} fill={deep} />
      <rect x={22} y={28} width={76} height={70} rx={24} fill={base} />
      <g clipPath={`url(#${clip})`}>
        <rect x={84} y={20} width={20} height={86} fill={deep} opacity={0.22} />
        <rect x={14} y={86} width={92} height={20} fill={deep} opacity={0.22} />
      </g>
      <rect x={32} y={43} width={56} height={32} rx={15} fill={deep} />
      <rect x={36} y={46} width={22} height={4} rx={2} fill={white} opacity={0.18} />
      <circle cx={48} cy={59} r={7} fill={white} />
      <circle cx={72} cy={59} r={7} fill={white} />
      <circle cx={50.5} cy={56.5} r={2.2} fill={pale} />
      <circle cx={74.5} cy={56.5} r={2.2} fill={pale} />
      <path d="M51 84 Q60 90 69 84" stroke={deep} strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <path d="M30 46 Q31 36 40 33" stroke={white} strokeOpacity={0.75} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <Sparkles white={white} points={[[106, 26, 7], [16, 30, 4.5]]} />
    </>
  );
}

function ScienceArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-flask`;
  const flask = 'M50 18 H70 V46 L99 92 Q105 105 90 105 H30 Q15 105 21 92 L50 46 Z';
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d={flask} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={60} cy={112} rx={38} />
      <path d={flask} fill={base} />
      <g clipPath={`url(#${clip})`}>
        <path d="M0 74 Q20 66 40 74 T80 74 T120 74 V120 H0 Z" fill={white} opacity={0.92} />
        <circle cx={46} cy={90} r={5} fill={base} opacity={0.6} />
        <circle cx={66} cy={84} r={3.5} fill={base} opacity={0.6} />
        <circle cx={76} cy={96} r={4} fill={base} opacity={0.6} />
        <rect x={78} y={10} width={40} height={100} fill={deep} opacity={0.2} />
      </g>
      <rect x={43} y={11} width={34} height={9} rx={4.5} fill={pale} />
      <rect x={70} y={11} width={7} height={9} rx={3} fill={deep} opacity={0.2} />
      <path d="M46 54 L32 78" stroke={white} strokeOpacity={0.8} strokeWidth={5} strokeLinecap="round" />
      <circle cx={86} cy={30} r={6} fill={white} opacity={0.85} />
      <circle cx={96} cy={14} r={4} fill={white} opacity={0.7} />
      <circle cx={80} cy={8} r={2.5} fill={white} opacity={0.6} />
      <Sparkles white={white} points={[[18, 26, 6]]} />
    </>
  );
}

function SportsArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-ball`;
  const cx = 68;
  const cy = 62;
  const r = 38;
  const pentagon = (px: number, py: number, pr: number, rotation: number) =>
    Array.from({ length: 5 }, (_, i) => {
      const angle = ((rotation + i * 72) * Math.PI) / 180;
      return `${(px + pr * Math.cos(angle)).toFixed(1)} ${(py + pr * Math.sin(angle)).toFixed(1)}`;
    }).join(' L');
  const outer = Array.from({ length: 5 }, (_, i) => {
    const angle = ((-90 + i * 72) * Math.PI) / 180;
    return [cx + 33 * Math.cos(angle), cy + 33 * Math.sin(angle), -90 + i * 72] as const;
  });
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={cx} cy={110} rx={30} />
      <path d="M8 50 H24 M2 64 H22 M10 78 H26" stroke={pale} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r} fill={white} />
      <g clipPath={`url(#${clip})`}>
        {outer.map(([x, y, rotation]) => (
          <g key={rotation}>
            <line
              x1={cx + 13 * Math.cos((rotation * Math.PI) / 180)}
              y1={cy + 13 * Math.sin((rotation * Math.PI) / 180)}
              x2={x}
              y2={y}
              stroke={deep}
              strokeOpacity={0.45}
              strokeWidth={2.5}
            />
            <path d={`M${pentagon(x, y, 11, rotation + 180)} Z`} fill={deep} />
          </g>
        ))}
        <path d={`M${pentagon(cx, cy, 13, -90)} Z`} fill={deep} />
        <path d={sphereShadePath(cx, cy, r)} fill={base} opacity={0.55} fillRule="evenodd" />
      </g>
      <path d="M42 46 A30 30 0 0 1 56 32" stroke={white} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Sparkles white={white} points={[[112, 22, 6]]} />
    </>
  );
}

function MythologyArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-shield`;
  const bolt = 'M67 30 L45 66 H60 L53 94 L79 55 H64 L72 30 Z';
  const rivets = Array.from({ length: 10 }, (_, i) => (i * 36 * Math.PI) / 180);
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <circle cx={62} cy={62} r={44} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={62} cy={112} rx={34} />
      <circle cx={62} cy={62} r={44} fill={deep} />
      <circle cx={62} cy={62} r={37} fill={pale} />
      <circle cx={62} cy={62} r={28} fill={base} />
      {rivets.map((angle) => (
        <circle
          key={angle}
          cx={62 + 40.5 * Math.cos(angle)}
          cy={62 + 40.5 * Math.sin(angle)}
          r={2.4}
          fill={deep}
          opacity={0.6}
        />
      ))}
      <path d={bolt} fill={deep} opacity={0.35} transform="translate(3 3)" />
      <path d={bolt} fill={white} strokeLinejoin="round" />
      <g clipPath={`url(#${clip})`}>
        <path d={sphereShadePath(62, 62, 44)} fill={deep} opacity={0.28} fillRule="evenodd" />
      </g>
      <path d="M30 44 A36 36 0 0 1 46 29" stroke={white} strokeOpacity={0.8} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Sparkles white={white} points={[[110, 20, 7], [16, 104, 4.5]]} />
    </>
  );
}

function FoodArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-bowl`;
  const bowl = 'M12 60 H108 Q106 104 60 106 Q14 104 12 60 Z';
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d={bowl} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={60} cy={112} rx={36} />
      <path
        d="M44 40 C38 32 50 26 44 16 M60 38 C54 30 66 24 60 12 M76 40 C70 32 82 26 76 16"
        stroke={white}
        strokeOpacity={0.8}
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
      <line x1={70} y1={56} x2={114} y2={18} stroke={deep} strokeWidth={5} strokeLinecap="round" />
      <line x1={78} y1={58} x2={118} y2={30} stroke={deep} strokeWidth={5} strokeLinecap="round" />
      <path d={bowl} fill={base} />
      <g clipPath={`url(#${clip})`}>
        <rect x={0} y={74} width={120} height={7} fill={pale} />
        <rect x={84} y={50} width={40} height={70} fill={deep} opacity={0.22} />
        <rect x={0} y={96} width={120} height={20} fill={deep} opacity={0.18} />
      </g>
      <ellipse cx={60} cy={60} rx={48} ry={9} fill={pale} />
      <ellipse cx={60} cy={60} rx={42} ry={6} fill={deep} opacity={0.55} />
      <path d="M30 59 Q38 55 46 59 T62 59 M58 61 Q66 57 74 61 T90 60" stroke={white} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      <ellipse cx={40} cy={58} rx={9} ry={4.5} fill={white} />
      <circle cx={40} cy={58} r={2.8} fill={pale} />
      <path d="M20 70 Q22 86 32 95" stroke={white} strokeOpacity={0.65} strokeWidth={4.5} strokeLinecap="round" fill="none" />
    </>
  );
}

function NatureArt({ deep, base, pale, white }: ArtProps) {
  return (
    <>
      <GroundShadow deep={deep} cx={60} cy={112} rx={34} />
      <path d="M20 106 Q60 82 100 106 Z" fill={deep} />
      <path d="M36 98 Q50 92 62 92" stroke={white} strokeOpacity={0.25} strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M60 98 Q58 78 62 56" stroke={pale} strokeWidth={5} strokeLinecap="round" fill="none" />
      {/* Sol yaprak */}
      <path d="M59 76 Q24 78 14 46 Q50 38 59 76 Z" fill={base} />
      <path d="M59 76 Q24 78 14 46 Q38 66 59 76 Z" fill={deep} opacity={0.25} />
      <path d="M57 73 Q38 62 22 50" stroke={pale} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      {/* Sağ yaprak */}
      <path d="M62 58 Q68 16 110 12 Q112 54 62 58 Z" fill={base} />
      <path d="M62 58 Q90 44 110 12 Q112 54 62 58 Z" fill={deep} opacity={0.25} />
      <path d="M65 55 Q84 36 104 18" stroke={pale} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      <path d="M72 26 Q80 18 92 16" stroke={white} strokeOpacity={0.75} strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M100 70 Q106 80 100 84 Q94 80 100 70 Z" fill={white} opacity={0.85} />
      <Sparkles white={white} points={[[24, 22, 6]]} />
    </>
  );
}

function GamingArt({ deep, base, pale, white, uid }: ArtProps) {
  const clip = `${uid}-pad`;
  const pad =
    'M32 40 H88 Q108 40 113 66 L118 90 Q121 106 106 104 Q97 103 90 90 L85 80 H35 L30 90 Q23 103 14 104 Q-1 106 2 90 L7 66 Q12 40 32 40 Z';
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d={pad} />
        </clipPath>
      </defs>
      <GroundShadow deep={deep} cx={60} cy={112} rx={44} />
      <path d={pad} fill={base} />
      <g clipPath={`url(#${clip})`}>
        <rect x={0} y={76} width={120} height={40} fill={deep} opacity={0.24} />
        <rect x={98} y={30} width={30} height={90} fill={deep} opacity={0.18} />
      </g>
      <rect x={25} y={52} width={9} height={24} rx={2.5} fill={deep} />
      <rect x={17.5} y={59.5} width={24} height={9} rx={2.5} fill={deep} />
      <rect x={50} y={56} width={8} height={4} rx={2} fill={deep} opacity={0.45} />
      <rect x={62} y={56} width={8} height={4} rx={2} fill={deep} opacity={0.45} />
      <circle cx={90} cy={53} r={5.5} fill={white} />
      <circle cx={100} cy={63} r={5.5} fill={pale} />
      <circle cx={80} cy={63} r={5.5} fill={pale} />
      <circle cx={90} cy={73} r={5.5} fill={white} />
      <path d="M14 64 Q17 50 30 46" stroke={white} strokeOpacity={0.75} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <Sparkles white={white} points={[[108, 18, 7], [60, 22, 4.5]]} />
    </>
  );
}

const ART: Record<CategoryId, (props: ArtProps) => React.JSX.Element> = {
  general: GeneralArt,
  history: HistoryArt,
  technology: TechnologyArt,
  science: ScienceArt,
  sports: SportsArt,
  mythology: MythologyArt,
  food: FoodArt,
  nature: NatureArt,
  gaming: GamingArt,
};

/** Kategori renginden figür tonları */
export function getCategoryArtTones(categoryId: CategoryId): ArtTones {
  const palette = CATEGORY_PALETTES[categoryId] ?? CATEGORY_PALETTES.general;
  // Altın karoda koyu yazı rengi var; figür detayları yine açık kalsın
  const white = palette.ink === '#FFFFFF' ? '#FFFFFF' : '#FFF6DA';
  return {
    deep: palette.lip,
    base: palette.light,
    pale: mixHex(palette.light, '#FFFFFF', 0.55),
    white,
  };
}

function CategoryArt({
  categoryId,
  size,
  tones,
}: {
  categoryId: CategoryId;
  size: number;
  /** Varsayılan: karo renginden türetilir */
  tones?: ArtTones;
}) {
  const uid = `art${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const Art = ART[categoryId] ?? GeneralArt;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Art uid={uid} {...(tones ?? getCategoryArtTones(categoryId))} />
    </svg>
  );
}

export default memo(CategoryArt);
