// Etappeikonene (samme som i Mesterøkta-appen og Stat Card), servert som statiske filer fra /icons
import { NAME } from '@/lib/format';
export default function StageIcon({ k, size = 28 }) {
  return <img className="sic" src={`/icons/${k}.svg`} width={size} height={size} alt={NAME[k] || ''} loading="lazy" />;
}
