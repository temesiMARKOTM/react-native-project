import { useContext, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TemaContext } from '../context/TemaContext';
import useBejegyzesek from '../hooks/useBejegyzesek';
import { tavolsag } from '../theme';
import Bejegyzes from './Bejegyzes';
import Kereso from './Kereso';
import TemaValtoGomb from './TemaValtoGomb';
import UjBejegyzes from './UjBejegyzes';

export default function Naplo() {
  const { szinek } = useContext(TemaContext);
  const { bejegyzesek, betoltes, hozzaad, kedvencValt } = useBejegyzesek();
  const { width } = useWindowDimensions();
  const ketOszlop = width >= 600;

  const [kereses, setKereses] = useState('');
  const [szuro, setSzuro] = useState('osszes');

  const osszes = bejegyzesek.length;
  const kedvencek = bejegyzesek.filter((b) => b.kedvenc).length;

  const lathato = useMemo(() => {
    const kifejezes = kereses.trim().toLowerCase();
    return bejegyzesek.filter((b) => {
      const talalat = b.cim.toLowerCase().includes(kifejezes) || b.hely.toLowerCase().includes(kifejezes);
      const szuroOk =
        szuro === 'osszes' || (szuro === 'kedvenc' && b.kedvenc) || (szuro === 'nemkedvenc' && !b.kedvenc);
      return talalat && szuroOk;
    });
  }, [bejegyzesek, kereses, szuro]);

  const szoveg = { color: szinek.szoveg };
  const statDoboz = [styles.statDoboz, { backgroundColor: szinek.kartya }];

  return (
    <SafeAreaView style={[styles.gyoker, { backgroundColor: szinek.hatter }]}>
      <ScrollView contentContainerStyle={styles.tartalom} keyboardShouldPersistTaps="handled">
        <TemaValtoGomb />

        <View style={styles.sor}>
          <View style={statDoboz}>
            <Text style={szoveg}>Összes: {osszes}</Text>
          </View>
          <View style={statDoboz}>
            <Text style={szoveg}>Kedvenc: {kedvencek}</Text>
          </View>
        </View>

        <UjBejegyzes onHozzaad={hozzaad} />
        <Kereso kereses={kereses} onKereses={setKereses} szuro={szuro} onSzuro={setSzuro} />

        <Text style={szoveg}>
          Találatok: {lathato.length} / {osszes}
        </Text>

        {betoltes ? (
          <Text style={szoveg}>Betöltés...</Text>
        ) : (
          <View style={ketOszlop && styles.racs}>
            {lathato.map((b) => (
              <View key={b.id} style={ketOszlop && styles.oszlop}>
                <Bejegyzes
                  cim={b.cim}
                  hely={b.hely}
                  leiras={b.leiras}
                  kep={b.kep}
                  kedvenc={b.kedvenc}
                  onKedvencValt={() => kedvencValt(b.id)}
                />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gyoker: {
    flex: 1,
  },
  tartalom: {
    padding: tavolsag.l,
    gap: tavolsag.m,
  },
  sor: {
    flexDirection: 'row',
    gap: tavolsag.s,
  },
  statDoboz: {
    flex: 1,
    padding: tavolsag.m,
    borderRadius: tavolsag.sarok,
    alignItems: 'center',
  },
  racs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  oszlop: {
    width: '48%',
  },
});
