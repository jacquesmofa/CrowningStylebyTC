import { Link } from 'react-router-dom';
import { Crown } from '../components/Logo';
import { useLang } from '../lib/i18n';

export default function NotFound() {
  const { t, to } = useLang();
  return (
    <div className="wrap grid min-h-[74vh] place-items-center py-20 text-center">
      <div><Crown className="mx-auto h-20 w-auto text-gold" /><h1 className="h1 mt-8">{t.notFound.title}</h1><p className="mt-5 text-[1.15rem] text-haze">{t.notFound.text}</p><Link to={to('home')} className="btn-gold mt-8">{t.notFound.cta}</Link></div>
    </div>
  );
}
