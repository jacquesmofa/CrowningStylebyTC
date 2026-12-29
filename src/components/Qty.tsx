import { useLang } from '../lib/i18n';

export default function Qty({ value, onChange, dark = false }: { value: number; onChange: (n: number) => void; dark?: boolean }) {
  const { t } = useLang();
  const b = 'grid h-[46px] w-11 place-items-center text-[1.4rem] leading-none';
  return (
    <div className={`inline-flex items-center border ${dark ? 'border-gold text-gold' : 'border-wine text-wine'}`}>
      <button type="button" className={b} onClick={() => onChange(value - 1)} aria-label={t.common.less}>−</button>
      <span className="w-8 text-center font-semibold" aria-live="polite">{value}</span>
      <button type="button" className={b} onClick={() => onChange(value + 1)} aria-label={t.common.more}>+</button>
    </div>
  );
}
