import {
  getTot,
  medaille,
  winnaar,
  aantalGeslaagden,
  gemiddelde
} from '../stats.js';

function check(naam, werkelijk, verwacht) {
  if (werkelijk === verwacht) {
    console.log(`OK: ${naam}`);
  } else {
    const werkelijkLabel = typeof werkelijk === 'object' && werkelijk !== null
      ? werkelijk.naam
      : werkelijk;
    const verwachtLabel = typeof verwacht === 'object' && verwacht !== null
      ? verwacht.naam
      : verwacht;
    console.log(`FOUT: ${naam} (verwacht ${verwachtLabel}, kreeg ${werkelijkLabel})`);
    process.exitCode = 1;
  }
}

check('totaal is de som van beide rondes', getTot({ r1: 12, r2: 8 }), 20);

const gemisteRonde = { r1: 20, r2: 0 };
check('gemiste ronde telt als 0', getTot(gemisteRonde), 20);
check('geslaagd vanaf 20 punten', aantalGeslaagden([gemisteRonde]), 1);

check('goud vanaf 35 punten', medaille(35), 'goud');
check('zilver vanaf 30 punten', medaille(30), 'zilver');
check('brons vanaf 25 punten', medaille(25), 'brons');
check('geen medaille onder 25 punten', medaille(24), '');

const spelersMetGelijkTotaal = [
  { naam: 'Lina', r1: 18, r2: 12 },
  { naam: 'Noor', r1: 15, r2: 15 }
];
check(
  'bij gelijk totaal wint de hoogste score in ronde 2',
  winnaar(spelersMetGelijkTotaal),
  spelersMetGelijkTotaal[1]
);

const drieSpelers = [
  { r1: 15, r2: 15 },
  { r1: 10, r2: 10 },
  { r1: 5, r2: 5 }
];
check('gemiddelde van drie spelers', gemiddelde(drieSpelers), 20);
