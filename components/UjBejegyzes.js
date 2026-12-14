import { useState } from 'react';
import Gomb from './Gomb';
import Mezo from './Mezo';

export default function UjBejegyzes({ onHozzaad }) {
  const [cim, setCim] = useState('');
  const [hely, setHely] = useState('');
  const [probalt, setProbalt] = useState(false);

  const mentes = () => {
    setProbalt(true);
    if (cim.trim() === '' || hely.trim() === '') {
      return;
    }
    onHozzaad(cim.trim(), hely.trim());
    setCim('');
    setHely('');
    setProbalt(false);
  };

  return (
    <>
      <Mezo placeholder="Cím" value={cim} onChangeText={setCim} hibas={probalt && cim.trim() === ''} />
      <Mezo placeholder="Helyszín" value={hely} onChangeText={setHely} hibas={probalt && hely.trim() === ''} />
      <Gomb cim="Bejegyzés hozzáadása" onPress={mentes} />
    </>
  );
}
