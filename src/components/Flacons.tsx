/** Four fragrance bottles drawn in gold line: perfume, mist, roll-on, oil. No brand is shown. */
const P = [
  'M34 40h32v18H34zM24 58h52v10H24zM12 68h76q6 0 6 6v104q0 8-8 8H14q-8 0-8-8V74q0-6 6-6zM20 118h60M20 172h60',
  'M38 8h24q4 0 4 4v26H34V12q0-4 4-4zM32 38h36v12H32zM30 50h40q8 4 8 14v112q0 10-10 10H32q-10 0-10-10V64q0-10 8-14zM22 92h56M22 150h56',
  'M36 62h28q4 0 4 4v112q0 8-8 8H40q-8 0-8-8V66q0-4 4-4zM36 62V26q0-6 6-6h16q6 0 6 6v36M32 84h36M32 160h36',
  'M44 14q6-10 12 0l-2 26h-8zM40 40h20v14H40zM40 54h20l6 16q22 14 22 58t-14 58H26q-14-14-14-58T34 70zM18 112q32 14 64 0',
];
export default function Flacon({ i, className }: { i: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 192" className={className} fill="#DDAE62" fillOpacity=".1" stroke="#DDAE62" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d={P[i]} />
    </svg>
  );
}
