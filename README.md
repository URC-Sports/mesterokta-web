# mesterokta-web

Offentlige Mesterøkta-sider for mesterokta.no, bygget i Next.js (App Router). Innholdet redigeres i portalen (portal.urcsports.no/mesterokta) og hentes her fra Supabase urc-portal via offentlige RPC-er. Ingen hemmeligheter i repoet: Bare den offentlige anon-nøkkelen brukes, sikkerheten ligger i RLS.

## Adresser
- `/` Velg arena (rpc `mo_cards`)
- `/<sted>` aktiv utgave, f.eks. `/trondheim` (rpc `mo_page` + `series_sessions`)
- `/moYY/<sted>` arkivert utgave, f.eks. `/mo26/trondheim`

Påmelding og resultatliste lenker foreløpig til portalen (`pamelding?m=<sted>`). Sidene bygges på nytt hvert minutt (ISR).

## Lokalt
    npm install
    npm run dev
Uten nett: `MO_FIXTURES=/sti/til/mappe npm run dev` leser `<rpc>.json` fra mappa.

## Deploy
Eget Vercel-prosjekt med domenet mesterokta.no (etter Vercel Pro). Miljøvariabler er valgfrie: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
