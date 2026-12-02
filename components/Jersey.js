import { JERSEY } from '@/lib/format';
export default function Jersey({ v, size = 18, title }) {
  const c = JERSEY[v];
  return (<svg width={size} height={size} viewBox="0 0 24 24" style={{ verticalAlign: 'middle' }} aria-label={title || (c ? c[2] : 'Ikke registrert')}>
    {title && <title>{title}</title>}
    <path d="M8 3 L10.3 3 C10.3 4.6 13.7 4.6 13.7 3 L16 3 L20.5 6.6 L17.6 10.2 L16.6 9.2 L16.6 21 L7.4 21 L7.4 9.2 L6.4 10.2 L3.5 6.6 Z"
      fill={c ? c[0] : 'none'} stroke={c ? c[1] : 'rgba(160,180,200,.5)'} strokeWidth={c ? 0.9 : 1} strokeLinejoin="round" />
  </svg>);
}
