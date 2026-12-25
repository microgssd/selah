/** A long view of a great domed basilica and its curved colonnades, after St Peter's in Rome. */
const col = (x: number, y: number, h: number, w = 7) => `M${x} ${y}h${w}v${h}h-${w}Z`;
const many = (from: number, to: number, step: number, y: number, h: number, w?: number) => {
  let d = '';
  for (let x = from; x <= to; x += step) d += col(x, y, h, w);
  return d;
};
/** One arm of the colonnade, drawn from the outer edge (x0) in to the façade (x1), rising in steps toward the viewer. */
function Arm({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'translate(1440) scale(-1 1)' : undefined}>
      <path d="M-420 170H502V240H-420Z" fill="var(--stone-2)" />
      <path d={many(-416, 485, 19, 182, 50, 9)} fill="var(--stone)" />
      <path d="M-430 158H502V172H-430ZM-430 230H502V240H-430Z" fill="var(--stone)" />
      <path d="M-430 172H502V176H-430Z" fill="var(--stone-3)" />
      <path d={many(-411, 450, 38, 142, 14, 6)} fill="var(--stone-2)" />
      {Array.from({ length: 23 }, (_, i) => <circle key={i} cx={-408 + i * 38} cy="139" r="4.500" fill="var(--stone-2)" />)}
    </g>
  );
}
export default function Basilica() {
  return (
    <svg className="basilica" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" style={{ overflow: 'visible' }}>
      <Arm /><Arm flip />
      {/* small domes */}
      {[560, 880].map((x) => <g key={x}><path d={`M${x - 26} 112A26 28 0 0 1 ${x + 26} 112Z`} fill="var(--stone-3)" /><path d={`M${x - 26} 110H${x + 26}V126H${x - 26}Z`} fill="var(--stone-2)" /><path d={`M${x - 3} 74H${x + 3}V86H${x - 3}Z`} fill="var(--stone-3)" /></g>)}
      {/* great dome */}
      <path d="M628 74C628 14 676-26 720-26S812 14 812 74Z" fill="var(--stone)" />
      <path d="M720-26C764-26 812 14 812 74H764C764 20 746-14 720-26Z" fill="var(--stone-2)" />
      <path d="M654 74C656 22 690-14 716-25M687 74C689 26 704-8 718-25M753 74C751 26 736-8 722-25M786 74C784 22 750-14 724-25M720 74V-25" fill="none" stroke="var(--stone-3)" strokeWidth="3" />
      <path d="M706-46H734V-24H706Z" fill="var(--stone)" /><path d="M722-46H734V-24H722Z" fill="var(--stone-2)" /><path d="M703-46 720-64 737-46Z" fill="var(--stone-3)" /><circle cx="720" cy="-67" r="5" fill="var(--sun)" /><path d="M718.500-90H721.500V-70H718.500ZM713-84H727V-81H713Z" fill="var(--sun)" />
      <path d="M622 72H818V82H622Z" fill="var(--stone-3)" /><path d="M630 82H810V122H630Z" fill="var(--stone-2)" /><path d={many(636, 800, 21, 85, 35, 9)} fill="var(--stone)" />
      {/* façade */}
      <path d="M500 126H940V240H500Z" fill="var(--stone)" /><path d="M494 122H946V132H494Z" fill="var(--stone-2)" />
      <path d="M500 150H940V155H500Z" fill="var(--stone-3)" />
      <path d="M640 150 720 122 800 150Z" fill="var(--stone)" stroke="var(--stone-3)" strokeWidth="3" />
      <path d={many(512, 925, 34.2, 156, 78, 9)} fill="var(--stone-2)" />
      {[534, 602, 670, 754, 822, 890].map((x) => <path key={x} d={`M${x - 8} 234V196A8 8 0 0 1 ${x + 8} 196V234ZM${x - 7} 182V166H${x + 7}V182Z`} fill="var(--stone-3)" />)}
      <path d="M706 234V192A14 14 0 0 1 734 192V234Z" fill="#7B1424" /><path d="M709 182V164H731V182Z" fill="var(--sun)" />
      <path d={many(520, 920, 33.3, 110, 12, 6)} fill="var(--stone-2)" />
      <path d="M470 234H970V240H470Z" fill="var(--stone-2)" />
    </svg>
  );
}
