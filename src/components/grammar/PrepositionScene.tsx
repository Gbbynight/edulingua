import type { ReactNode } from "react";
import type { Kind, Prep, Scene } from "@/lib/prepositions";

const C = { navy: "#1b2a4a", teal: "#12857a", orange: "#e0823a", sand: "#f2c14e", sky: "#dbeafe", water: "#7db4dd", grass: "#7fae5b", paper: "#ffffff" };
const line = { stroke: C.navy, strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const Ball = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill={C.orange} {...line} />;
/** Hộp mở mặt trước để thấy bên trong. */
const Box = ({ x, y, w = 36, h = 30, open = false }: { x: number; y: number; w?: number; h?: number; open?: boolean }) => <rect x={x} y={y} width={w} height={h} rx={3} fill={open ? C.paper : C.sand} {...line} />;
const Ground = () => <path d="M6 82H134" {...line} />;
const Tree = () => <g><rect x={63} y={44} width={14} height={38} fill="#a8561a" {...line} /><circle cx={70} cy={30} r={22} fill={C.grass} {...line} /></g>;
const Person = ({ x, y, color = C.orange }: { x: number; y: number; color?: string }) => <g><circle cx={x} cy={y - 24} r={7} fill={C.sand} {...line} /><path d={`M${x - 8} ${y}V${y - 9}a8 8 0 0 1 16 0V${y}Z`} fill={color} {...line} /></g>;
const House = ({ label }: { label?: boolean }) => <g><rect x={62} y={34} width={64} height={48} fill={C.paper} {...line} />{label ? <path d="M94 12v14M87 19h14" stroke="#ba1a1a" strokeWidth={5} /> : <path d="M56 36 94 10l38 26Z" fill={C.teal} {...line} />}</g>;
const Cat = ({ x, y }: { x: number; y: number }) => <g><ellipse cx={x} cy={y - 7} rx={13} ry={7} fill={C.orange} {...line} /><path d={`M${x + 7} ${y - 12}l1-9 5 4 5-4 1 9a6 6 0 0 1-12 0Z`} fill={C.orange} {...line} /></g>;
const Bed = () => <g><path d="M58 44V82M128 60V82" {...line} /><rect x={58} y={60} width={70} height={13} rx={3} fill={C.teal} {...line} /></g>;
const Arrow = ({ d, tip }: { d: string; tip: string }) => <g fill="none" stroke="#8e3f9e" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d={d} strokeDasharray="7 6" /><path d={tip} /></g>;
const Water = () => <path d="M6 48q8-7 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0V86H6Z" fill={C.water} {...line} />;
const Blades = ({ h }: { h: number }) => <path d={Array.from({ length: 17 }, (_, i) => `M${10 + i * 7.5} 82l${i % 2 ? 3 : -2}-${h - (i % 3) * 4}`).join("")} stroke={C.grass} strokeWidth={4.5} strokeLinecap="round" />;

const SCENES: Record<Scene, ReactNode> = {
  onBox: <><Ground /><Box x={48} y={46} w={44} h={36} /><Ball x={70} y={37} /></>,
  inBox: <><Ground /><Box x={48} y={46} w={44} h={36} open /><Ball x={70} y={72} /></>,
  frontTree: <><Ground /><Tree /><Ball x={70} y={71} r={11} /></>,
  behindTree: <><Ground /><Ball x={79} y={71} r={11} /><Tree /></>,
  nextBox: <><Ground /><Box x={44} y={52} /><Ball x={92} y={73} /></>,
  betweenBoxes: <><Ground /><Box x={18} y={52} /><Ball x={70} y={73} /><Box x={86} y={52} /></>,
  onWater: <><Water /><path d="M72 42V12l22 24H72Z" fill={C.paper} {...line} /><path d="M44 42h54l-9 14H53Z" fill={C.orange} {...line} /></>,
  inWater: <><Water /><path d="M84 67l14-9v18Z" fill={C.orange} {...line} /><ellipse cx={68} cy={67} rx={18} ry={9} fill={C.orange} {...line} /><circle cx={58} cy={65} r={2} fill={C.navy} /></>,
  onGrass: <><Blades h={9} /><Ground /><Person x={70} y={76} /></>,
  inGrass: <><Person x={70} y={80} /><Blades h={46} /><Ground /></>,
  atHospital: <><Ground /><House label /><Person x={34} y={82} /><path d="M34 42c-6-8-8-11-8-15a8 8 0 0 1 16 0c0 4-2 7-8 15Z" fill="#ba1a1a" {...line} /></>,
  inHospital: <><Ground /><House label /><Person x={94} y={82} /></>,
  between: <><Ground /><Box x={18} y={52} /><Ball x={70} y={73} /><Box x={86} y={52} /></>,
  among: <>{[[18, 8], [58, 6], [98, 10], [12, 38], [104, 40], [30, 64], [64, 66], [94, 68]].map(([x, y]) => <Box key={`${x}-${y}`} x={x} y={y} w={22} h={18} />)}<Ball x={70} y={45} /></>,
  inHouse: <><Ground /><House /><Person x={94} y={82} /></>,
  intoHouse: <><Ground /><House /><Person x={22} y={82} /><Arrow d="M36 66H82" tip="M76 58l9 8-9 8" /></>,
  onBed: <><Ground /><Bed /><Cat x={92} y={59} /></>,
  ontoBed: <><Ground /><Bed /><Cat x={22} y={81} /><Arrow d="M26 54Q52 10 88 48" tip="M76 47l13 2-1-13" /></>,
  atCorner: <><path d="M6 60H52V86M88 86V60H134M6 36H52V10M88 10V36H134" fill="none" {...line} /><rect x={92} y={12} width={26} height={20} fill={C.sand} {...line} /><circle cx={88} cy={36} r={6} fill="#ba1a1a" {...line} /></>,
  inCorner: <><rect x={20} y={10} width={100} height={72} fill={C.paper} {...line} /><path d="M94 40v34M94 58h18v16" fill="none" stroke={C.orange} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></>,
};

const Svg = ({ children, className }: { children: ReactNode; className: string }) => <svg viewBox="0 0 140 90" className={className} aria-hidden focusable="false">{children}</svg>;
/** Tranh minh họa; câu bên dưới đã nói đủ nội dung nên ẩn với trình đọc màn hình. */
export const PrepositionScene = ({ scene }: { scene: Scene }) => <Svg className="h-28 w-full rounded-xl bg-surface-low">{SCENES[scene]}</Svg>;

const Axis = () => <path d="M8 62H130M121 54l9 8-9 8" fill="none" {...line} />;
const ICONS: Record<Kind, Record<Prep, ReactNode>> = {
  // Trục thời gian: một chấm, một ô ngày, một khoảng dài
  time: {
    at: <><Axis /><Ball x={66} y={62} r={10} /></>,
    on: <><Axis /><rect x={50} y={38} width={32} height={34} rx={4} fill={C.orange} {...line} /><path d="M50 48h32" {...line} /></>,
    in: <><Axis /><rect x={22} y={48} width={88} height={24} rx={4} fill={C.orange} {...line} /></>,
  },
  place: {
    at: <><path d="M10 62H130" {...line} /><circle cx={70} cy={62} r={11} fill={C.orange} {...line} /></>,
    on: <><path d="M34 52 106 52 130 78H10Z" fill={C.sand} {...line} /><Ball x={70} y={50} r={12} /></>,
    in: <><path d="M36 30h56l16-16H52ZM92 30v48l16-16V14Z" fill={C.sky} {...line} /><rect x={36} y={30} width={56} height={48} fill={C.paper} {...line} /><Ball x={64} y={62} r={12} /></>,
  },
};
export const PrepositionIcon = ({ kind, prep }: { kind: Kind; prep: Prep }) => <Svg className="h-20 w-32 shrink-0 rounded-xl bg-white">{ICONS[kind][prep]}</Svg>;
