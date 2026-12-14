import { useEffect, useState } from 'react';

const MINTALISTA = [
  {
    id: 1,
    cim: 'Balatoni hétvége',
    hely: 'Siófok',
    leiras: 'Napsütés, fagyi és hosszú séta a parton.',
    kedvenc: false,
    kep: 'https://picsum.photos/seed/siofok/600/320',
  },
  {
    id: 2,
    cim: 'Egri vár',
    hely: 'Eger',
    leiras: 'Felmentünk a bástyákra, onnan szép a kilátás a városra.',
    kedvenc: true,
    kep: 'https://picsum.photos/seed/eger/600/320',
  },
  { id: 3, cim: 'Tokaji borvidék', hely: 'Tokaj', kedvenc: false },
];

export default function useBejegyzesek() {
  const [bejegyzesek, setBejegyzesek] = useState([]);
  const [betoltes, setBetoltes] = useState(true);
  useEffect(() => {
    const idozito = setTimeout(() => {
      setBejegyzesek(MINTALISTA);
      setBetoltes(false);
    }, 800);
    return () => clearTimeout(idozito);
  }, []);

  const hozzaad = (cim, hely) => {
    const uj = { id: Date.now(), cim, hely, kedvenc: false };
    setBejegyzesek((b) => [...b, uj]);
  };

  const kedvencValt = (id) => {
    setBejegyzesek((b) => b.map((elem) => (elem.id === id ? { ...elem, kedvenc: !elem.kedvenc } : elem)));
  };

  return { bejegyzesek, betoltes, hozzaad, kedvencValt };
}
