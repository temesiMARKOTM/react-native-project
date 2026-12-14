import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { tavolsag } from '../theme';
import KedvencSav from './KedvencSav';
import TemaValtoGomb from './TemaValtoGomb';
import UjBejegyzes from './UjBejegyzes';

export default function ListaFejlec({ osszes, talalatok, kedvencek, onHozzaad }) {
  const { szinek } = useContext(TemaContext);
  const szoveg = { color: szinek.szoveg };
  const statDoboz = [styles.statDoboz, { borderColor: szinek.keret }];

  return (
    <View style={styles.fejlec}>
      <TemaValtoGomb />
      <View style={styles.sor}>
        <View style={statDoboz}>
          <Text style={szoveg}>Összes: {osszes}</Text>
        </View>
        <View style={statDoboz}>
          <Text style={szoveg}>Kedvenc: {kedvencek.length}</Text>
        </View>
      </View>
      <KedvencSav kedvencek={kedvencek} />
      <UjBejegyzes onHozzaad={onHozzaad} />
      <Text style={{ color: szinek.szurke }}>Találatok: {talalatok}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fejlec: {
    gap: tavolsag.m,
    marginBottom: tavolsag.m,
  },
  sor: {
    flexDirection: 'row',
    gap: tavolsag.s,
  },
  statDoboz: {
    flex: 1,
    padding: tavolsag.m,
    borderWidth: 1,
    borderRadius: tavolsag.sarok,
    alignItems: 'center',
  },
});
