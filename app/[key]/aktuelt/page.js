// lopernesmester.no/2026/aktuelt: Nyheter, deltakerhistorier og dueller publisert fra portalen
import Shell from '@/components/Shell';
import { load, meta } from '@/lib/page';
import { mediaUrl } from '@/lib/env';
import { fmtDate, NEWS_KIND } from '@/lib/format';

export const generateMetadata = ({ params, searchParams }) => meta(params, searchParams, 'Aktuelt');

export default async function Aktuelt({ params, searchParams }) {
  const { k, preview, data } = await load(params, searchParams);
  const news = data.news || [];
  return (<Shell data={data} k={k} tab="aktuelt" preview={preview}>
    <section className="panel"><div className="eyebrow">Aktuelt</div><h2 className="h">Nyheter, historier og dueller</h2>
      {!news.length && <p className="soon">Ingen saker publisert ennå. Her kommer nyheter, historier om deltakerne og duellene før løpet.</p>}
      <div className="feed">{news.map(n => (
        <article key={n.id} id={'s-' + n.id} className={'post k-' + n.kind}>
          {n.photo_path && <img src={mediaUrl(n.photo_path)} alt="" />}
          <div className="pin">
            <div className="meta"><span className={'chip mini k-' + n.kind}>{NEWS_KIND[n.kind] || 'Aktuelt'}</span><time>{fmtDate(n.published_at)}</time></div>
            <h3>{n.title}</h3>
            {n.body && <p className="body">{n.body}</p>}
          </div>
        </article>))}</div>
    </section>
  </Shell>);
}
