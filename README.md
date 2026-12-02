# lopernesmester-web

Arrangementssidene for Løpernes Mester (lopernesmester.no), bygget i Next.js. Innholdet skrives i portalen (arrangementet → Administrasjon → Arrangementssiden) og hentes fra Supabase urc-portal via offentlige RPC-er. Bare den offentlige anon-nøkkelen brukes, sikkerheten ligger i RLS.

## Adresser
- `/` alle offentlige utgaver (rpc `lm_events`)
- `/2026` arrangementet `lm26` (rpc `lm_page`, `event_startlist`, `event_results`)
- `/<slug>` et annet arrangement, f.eks. en offentlig testkopi

Sidene bygges på nytt hvert minutt, resultatene hvert 30. sekund.

## Lokalt
    npm install
    npm run dev
Uten nett: `LM_FIXTURES=/sti/til/mappe npm run dev` leser `<rpc>.json` fra mappa.
