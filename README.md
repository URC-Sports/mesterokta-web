# mesterokta-web

Offentlige Mesterøkta-sider for mesterokta.no, bygget i Next.js (App Router). Innholdet redigeres i portalen (portal.urcsports.no/mesterokta) og hentes her fra Supabase urc-portal via offentlige RPC-er. Ingen hemmeligheter i repoet: Bare den offentlige anon-nøkkelen brukes, sikkerheten ligger i RLS.

## Adresser
- `/` Velg arena (rpc `mo_cards`), bygget her
- `/<sted>` Mesterøkta-siden for stedet, f.eks. `/trondheim`: Informasjon, Deltakere, Resultater og Delta/Min side
- `/moYY/<sted>` arkivert sesong, f.eks. `/mo26/trondheim`
- `/?event=<sted>` gamle lenker, sendes videre til `/<sted>`

`/<sted>` og `/moYY/<sted>` er appen i portalen (`portal.urcsports.no/app?m=<sted>&ar=<år>`), servert her med rewrite i `next.config.mjs`. Appen leser stedet fra stien når den ikke kjører på portal.urcsports.no. Alt redigeres i portalen.

## Lokalt
    npm install
    npm run dev
Uten nett: `MO_FIXTURES=/sti/til/mappe npm run dev` leser `<rpc>.json` fra mappa.

## Deploy
Vercel-prosjektet `mesterokta-web` (team urcsports) med domenet mesterokta.no. Miljøvariabler er valgfrie: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
