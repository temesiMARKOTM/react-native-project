import { memo, useContext } from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { betumeret, tavolsag } from '../theme';
import Gomb from './Gomb';

function Bejegyzes({ id, cim, hely, leiras, kep, kedvenc, onKedvencValt }) {
  console.log('Bejegyzes render:', cim);
  const { szinek } = useContext(TemaContext);
  const szoveg = { color: szinek.szoveg };

  return (
    <View
      style={[
        styles.kartya,
        { backgroundColor: szinek.kartya, borderColor: szinek.keret, shadowColor: szinek.arnyek },
        kedvenc && [styles.kedvenc, { borderLeftColor: szinek.kiemeles }],
      ]}
    >
      {kep ? (
        <View>
          <Image source={{ uri: kep }} style={styles.kep} />
          {kedvenc ? <Text style={[styles.csillag, { color: szinek.csillag }]}>★</Text> : null}
        </View>
      ) : null}

      <View style={styles.fejlec}>
        <Text style={[styles.cim, szoveg]}>{cim}</Text>
        <Gomb
          cim={kedvenc ? '★' : '☆'}
          tipus={kedvenc ? 'elsodleges' : 'masodlagos'}
          onPress={() => onKedvencValt(id)}
        />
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
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  kedvenc: {
    borderLeftWidth: 3,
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

export default memo(Bejegyzes);
