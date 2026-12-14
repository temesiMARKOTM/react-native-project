import { useCallback, useEffect, useState } from 'react';

const MINTALISTA = [
  {
    id: '1',
    cim: 'Balatoni hétvége',
    hely: 'Siófok',
    leiras: 'Napsütés, fagyi és hosszú séta a parton.',
    kedvenc: false,
    kep: 'https://picsum.photos/seed/siofok/600/320',
  },
  {
    id: '2',
    cim: 'Egri vár',
    hely: 'Eger',
    leiras: 'Felmentünk a bástyákra, onnan szép a kilátás a városra.',
    kedvenc: true,
    kep: 'https://picsum.photos/seed/eger/600/320',
  },
  { id: '3', cim: 'Tokaji borvidék', hely: 'Tokaj', kedvenc: false },
  {
    id: '4',
    cim: 'Szépasszony-völgy',
    hely: 'Eger',
    leiras: 'Este végigsétáltunk a pincesoron.',
    kedvenc: false,
  },
  {
    id: '5',
    cim: 'Pécsi séta',
    hely: 'Pécs',
    leiras: 'Megnéztük a székesegyházat és a Zsolnay negyedet.',
    kedvenc: false,
    kep: 'https://picsum.photos/seed/pecs/600/320',
  },
];

export default function useBejegyzesek() {
  const [bejegyzesek, setBejegyzesek] = useState([]);
  const [betoltes, setBetoltes] = useState(true);
  const [frissul, setFrissul] = useState(false);
  useEffect(() => {
    const idozito = setTimeout(() => {
      setBejegyzesek(MINTALISTA);
      setBetoltes(false);
    }, 800);
    return () => clearTimeout(idozito);
  }, []);

  const hozzaad = useCallback((cim, hely) => {
    const uj = { id: Date.now().toString(), cim, hely, kedvenc: false };
    setBejegyzesek((b) => [...b, uj]);
  }, []);

  const kedvencValt = useCallback((id) => {
    setBejegyzesek((b) => b.map((elem) => (elem.id === id ? { ...elem, kedvenc: !elem.kedvenc } : elem)));
  }, []);

  const frissit = useCallback(() => {
    setFrissul(true);
    setTimeout(() => {
      const uj = { id: Date.now().toString(), cim: 'Frissített bejegyzés', hely: 'Győr', kedvenc: false };
      setBejegyzesek((b) => [uj, ...b]);
      setFrissul(false);
    }, 1000);
  }, []);

  return { bejegyzesek, betoltes, frissul, hozzaad, kedvencValt, frissit };
}
