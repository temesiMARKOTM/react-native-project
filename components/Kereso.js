import { StyleSheet, View } from 'react-native';
import { tavolsag } from '../theme';
import Gomb from './Gomb';
import Mezo from './Mezo';

const SZUROK = [
  { kulcs: 'osszes', felirat: 'Összes' },
  { kulcs: 'kedvenc', felirat: 'Kedvencek' },
  { kulcs: 'nemkedvenc', felirat: 'Nem kedvencek' },
];

export default function Kereso({ kereses, onKereses, szuro, onSzuro }) {
  return (
    <>
      <View style={styles.sor}>
        <Mezo
          style={styles.kitolt}
          placeholder="Keresés cím vagy helyszín alapján"
          value={kereses}
          onChangeText={onKereses}
        />
        <Gomb cim="Törlés" tipus="veszelyes" style={styles.torles} onPress={() => onKereses('')} />
      </View>
      <View style={styles.sor}>
        {SZUROK.map((s) => (
          <Gomb
            key={s.kulcs}
            cim={s.felirat}
            tipus={szuro === s.kulcs ? 'elsodleges' : 'masodlagos'}
            style={styles.kitolt}
            onPress={() => onSzuro(s.kulcs)}
          />
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sor: {
    flexDirection: 'row',
    gap: tavolsag.s,
  },
  kitolt: {
    flex: 1,
  },
  torles: {
    width: 90,
  },
});
