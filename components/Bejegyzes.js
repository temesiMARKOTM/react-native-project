import { useContext } from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { betumeret, tavolsag } from '../theme';
import Gomb from './Gomb';

export default function Bejegyzes({ cim, hely, leiras, kep, kedvenc, onKedvencValt }) {
  const { szinek } = useContext(TemaContext);
  const szoveg = { color: szinek.szoveg };

  return (
    <View
      style={[
        styles.kartya,
        { backgroundColor: szinek.kartya, borderColor: szinek.keret, shadowColor: szinek.arnyek },
        kedvenc && [styles.kedvenc, { borderLeftColor: szinek.kedvenc }],
      ]}
    >
      {kep ? (
        <View>
          <Image source={{ uri: kep }} style={styles.kep} />
          {kedvenc ? <Text style={[styles.csillag, { color: szinek.kedvenc }]}>★</Text> : null}
        </View>
      ) : null}

      <View style={styles.fejlec}>
        <Text style={[styles.cim, szoveg]}>{cim}</Text>
        <Gomb cim={kedvenc ? '★ Kedvenc' : '☆ Kedvenc'} onPress={onKedvencValt} />
      </View>

      <Text style={szoveg}>
        Helyszín: <Text style={{ color: szinek.szurke }}>{hely}</Text>
      </Text>

      {leiras ? (
        <Text numberOfLines={2} style={szoveg}>
          {leiras}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kartya: {
    padding: tavolsag.m,
    margin: tavolsag.xs,
    borderRadius: tavolsag.sarok,
    borderWidth: 1,
    gap: tavolsag.s,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  kedvenc: {
    borderLeftWidth: 5,
  },
  kep: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  csillag: {
    position: 'absolute',
    top: tavolsag.s,
    right: tavolsag.s,
    fontSize: betumeret.csillag,
  },
  fejlec: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tavolsag.s,
  },
  cim: {
    flex: 1,
    fontSize: betumeret.cim,
    fontWeight: 'bold',
  },
});
