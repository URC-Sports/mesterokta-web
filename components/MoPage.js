// Mesterøkt-siden for ett sted (aktiv utgave eller arkiv). Server-komponent: ferdig HTML til søkemotorer og deling.
import CourseMap from './CourseMap';
import { mediaUrl, signupUrl, resultsUrl, archiveSeg } from '@/lib/data';
import { NAME, TAG, COLOR, JERSEYS, fmtLen, fmtDate, period, todayOslo, isStrava } from '@/lib/format';

export default function MoPage({ data, sessions }) {
  const { series: s, location: loc, content: ct = {}, texts: T = {}, editions = [] } = data;
  const course = (ct.course || []).filter(c => c && c.key);
  const route = ct.route || {};
  const hasMap = course.some(c => c.start || c.line?.length > 1) || route.line?.length > 1;
  const today = todayOslo();
  const upcoming = (sessions?.sessions || []).filter(x => x.listed !== false && (!x.event_date || x.event_date >= today));
  const older = editions.filter(e => e.slug !== s.slug && e.status === 'historikk');
  const photo = mediaUrl(ct.photo_path);
  const live = !s.archive && s.status !== 'historikk';

  return (<>
    {s.archive && <div className="notice">Dette er arkivet for {s.name} {s.season}. {editions.find(e => e.status !== 'historikk') && <a href={`/${s.path}`}>Gå til årets utgave →</a>}</div>}
    <section className="hero">
      {photo && <img src={photo} alt="" />}
      <div className="in">
        <h1>{s.name}</h1>
        <div className="meta">{[loc?.name, loc?.city].filter(Boolean).join(', ')} · {period(s)}</div>
        {live && <a className="btn" href={signupUrl(s.path)}>Meld deg på</a>}
      </div>
    </section>

    {(ct.intro || s.description) && <section className="panel">
      <h2>Om Mesterøkta</h2>
      {ct.intro && <p className="body">{ct.intro}</p>}
      {s.description && <p className="body">{s.description}</p>}
    </section>}

    {course.length > 0 && <section className="panel">
      <h2>Løypa</h2>
      {(route.note || route.strava_url) && <p className="muted" style={{ fontSize: 14, margin: 0 }}>{route.note} {route.strava_url && <a href={route.strava_url} target="_blank" rel="noopener">Hele løypa på Strava ↗</a>}</p>}
      {hasMap && <CourseMap course={course} route={route} />}
      <div className="stages">{course.map((c, i) => (
        <div className="stage" key={c.key}>
          <div className="h"><span className="num" style={{ background: COLOR[c.key] }}>{i + 1}</span>{NAME[c.key]}</div>
          <div>{c.description || TAG[c.key]}</div>
          {c.distance_m ? <div className="len">{fmtLen(c.distance_m)}{c.climb_m ? ` · ${c.climb_m} hm` : ''}</div> : null}
          {c.strava_url && <a href={c.strava_url} target="_blank" rel="noopener">{isStrava(c.strava_url) ? 'Strava-segment' : 'Se traséen'} ↗</a>}
        </div>))}
      </div>
    </section>}

    {ct.practical && <section className="panel"><h2>Praktisk info</h2><p className="body">{ct.practical}</p></section>}

    {live && <section className="panel">
      <h2>Økter</h2>
      {upcoming.length ? upcoming.map(x => {
        const [y, m, d] = (x.event_date || '').split('-');
        return <div className="ses" key={x.id}>
          <div className="d">{x.event_date ? <><b>{+d}.</b><span>{fmtDate(x.event_date).split(' ')[1]}</span></> : <b>–</b>}</div>
          <div><div className="t">{x.name}</div><div className="muted" style={{ fontSize: 14 }}>{x.venue}{x.open === false ? ' · Lukket økt' : ''}</div></div>
        </div>;
      }) : <p className="muted">Nye økter publiseres fortløpende. Du kan melde deg på og løpe etappene når det passer deg i perioden.</p>}
      <a className="btn" href={signupUrl(s.path)}>Meld deg på</a> <a className="btn ghost" href={resultsUrl(s.path)}>Se resultatlista</a>
    </section>}

    {!live && <section className="panel"><h2>Resultater {s.season}</h2><a className="btn" href={resultsUrl(s.path, s.season)}>Se resultatlista</a></section>}

    <section className="panel">
      <h2>Slik fungerer det</h2>
      {T.mo_deltakelse && <><h3>Deltakelse</h3><p className="body">{T.mo_deltakelse}</p></>}
      {T.mo_poeng && <><h3>Poeng</h3><p className="body">{T.mo_poeng}</p></>}
      {T.mo_troyer && <><h3>Trøyegradering</h3>
        <div className="jer">{JERSEYS.map(([c, n, d]) => <span key={n}><i style={{ background: c }} />{n}{d && <span className="muted"> {d}</span>}</span>)}</div>
        <p className="body">{T.mo_troyer}</p></>}
    </section>

    {older.length > 0 && <section className="panel"><h2>Tidligere utgaver</h2>
      {older.map(e => <div key={e.slug}><a href={`/${archiveSeg(e.season)}/${e.path}`}>{e.name} {e.season}</a></div>)}
    </section>}
  </>);
}
