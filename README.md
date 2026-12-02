# lopernesmester-web

Arrangementssidene for Løpernes Mester (lopernesmester.no), bygget i Next.js. Innholdet skrives i portalen (arrangementet → Arrangementssiden, verktøyene og Relasjoner) og hentes fra Supabase urc-portal via offentlige RPC-er. Bare den offentlige anon-nøkkelen brukes, sikkerheten ligger i RLS og RPC-ene.

## Adresser
- `/` alle offentlige utgaver (rpc `lm_events`)
- `/2026` Informasjon: Banner, påmeldte, etapper, program fra Simulatoren, løypekart, arena fra Riggen, siste nytt, praktisk info, profiler og partnere (rpc `lm_page`)
- `/2026/aktuelt` Nyheter, deltakerhistorier og dueller publisert fra portalen
- `/2026/deltakere` Påmeldte. Stat Card-knappen vises først når arrangementet er ferdig
- `/2026/deltakere/<løper-id>` Stat Card for én løper (ingen nedlasting)
- `/2026/resultater` Live: Nedtelling til start (`starts_at`), live under tidsrommet (`live_from`–`live_to`), endelig liste etterpå (rpc `lm_live`, `lm_live_stamp`)
- `/<slug>` et annet arrangement, f.eks. en testkopi. Skjulte arrangementer vises med `?forhandsvis=<preview_token>` (lenke i portalen)

Under løpet spør nettleseren `lm_live_stamp` hvert 2,5 sekund og henter hele lista (`lm_live`) bare når noe er endret. Sidene ellers bygges på nytt hvert minutt.

## Lokalt
    npm install
    npm run dev
Uten nett: `LM_FIXTURES=/sti/til/mappe npm run dev` leser `<rpc>.json` fra mappa.
