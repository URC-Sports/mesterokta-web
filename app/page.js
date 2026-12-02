// mesterokta.no: Velg arena. Kortene er de samme som legges inn på urcsports.no/mesterokta.
import { moCards, mediaUrl } from '@/lib/data';
import { period } from '@/lib/format';

export const revalidate = 60;

export default async function Home() {
  const cards = await moCards();
  return (<>
    <h1 className="h1">Velg arena</h1>
    <p className="lead">Det sosiale formatet for bedrifter, klubber og vennegjenger flere steder gjennom sesongen. Fem etapper, poeng og trøyer.</p>
    <div className="cards" style={{ marginTop: 24 }}>
      {cards.map(c => (
        <a className="card" href={c.status === 'historikk' && c.season ? `/mo${String(c.season).slice(2)}/${c.path}` : `/${c.path}`} key={c.slug}>
          <div className="img" style={c.photo_path ? { backgroundImage: `url(${mediaUrl(c.photo_path)})` } : {}} />
          <div className="c">
            <div className="loc">{[c.location?.name ?? c.location_name, c.location?.city ?? c.city].filter(Boolean).join(', ')}</div>
            <h3>{c.name}</h3>
            {c.card_text && <p>{c.card_text}</p>}
            <p style={{ marginTop: 8, fontSize: 13 }}>{period(c)}</p>
          </div>
        </a>))}
      {!cards.length && <p className="muted">Ingen aktive Mesterøkter akkurat nå.</p>}
    </div>
  </>);
}
