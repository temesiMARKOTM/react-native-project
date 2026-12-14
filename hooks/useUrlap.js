import { useState } from 'react';

export default function useUrlap(onHozzaad) {
  const [cim, setCim] = useState('');
  const [hely, setHely] = useState('');
  const [probalt, setProbalt] = useState(false);

  const cimUres = cim.trim() === '';
  const helyUres = hely.trim() === '';

  const mentes = () => {
    setProbalt(true);
    if (cimUres || helyUres) {
      return;
    }
    onHozzaad(cim.trim(), hely.trim());
    setCim('');
    setHely('');
    setProbalt(false);
  };

  return { cim, setCim, hely, setHely, cimHibas: probalt && cimUres, helyHibas: probalt && helyUres, mentes };
}
