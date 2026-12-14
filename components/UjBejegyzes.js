import Gomb from './Gomb';
import Mezo from './Mezo';

export default function UjBejegyzes({ urlap }) {
  const { cim, setCim, hely, setHely, cimHibas, helyHibas, mentes } = urlap;

  return (
    <>
      <Mezo placeholder="Cím" value={cim} onChangeText={setCim} hibas={cimHibas} />
      <Mezo placeholder="Helyszín" value={hely} onChangeText={setHely} hibas={helyHibas} />
      <Gomb cim="Bejegyzés hozzáadása" onPress={mentes} />
    </>
  );
}
