// Favorittsport (samme liste som i Mesterøkta-appen)
export const SPORTS = [
  ['LØPING', [['lop_generelt','Løping (generelt)'],['lop_gate_bane','Gate- og baneløping'],['lop_motbakke','Motbakkeløping'],['lop_skyrunning','Skyrunning'],['lop_terreng','Terrengløping'],['lop_ultra','Ultraløping']]],
  ['SYKLING', [['syk_landevei','Landevei'],['syk_mtb','Terreng/MTB'],['syk_bane','Bane']]],
  ['VINTERIDRETT', [['vin_langrenn','Langrenn'],['vin_skiskyting','Skiskyting'],['vin_randonee','Randonée'],['vin_skoyteloping','Skøyteløp'],['vin_ishockey','Ishockey']]],
  ['BALLSPORT', [['ball_fotball','Fotball'],['ball_handball','Håndball'],['ball_bandy','Bandy'],['ball_tennis_padel','Tennis/padel']]],
  ['VANNIDRETT', [['vann_svomming','Svømming'],['vann_roing_padling','Roing/padling']]],
  ['KAMPSPORT', [['kamp_bryting','Bryting/judo/BJJ'],['kamp_boksing','Boksing/MMA']]],
  ['STYRKE & FITNESS', [['styrke_trening','Styrketrening'],['styrke_funksjonell','Funksjonell fitness (HYROX/Crossfit)'],['styrke_vektlofting','Vektløfting']]],
  ['MULTISPORT', [['multi_triatlon','Triatlon'],['multi_ocr','Hinderløp (OCR)'],['multi_orientering','Orientering']]],
  ['ANNET', [['annet','Annet']]],
];
export const SPORT_LABEL = Object.fromEntries(SPORTS.flatMap(([, o]) => o));
