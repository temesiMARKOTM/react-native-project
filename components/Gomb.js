import { useContext } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { tavolsag } from '../theme';

export default function Gomb({ cim, onPress, tipus = 'elsodleges', style }) {
  const { szinek } = useContext(TemaContext);
  const valtozatok = {
    elsodleges: { hatter: szinek.kiemeles, keret: szinek.kiemeles, szoveg: szinek.gombSzoveg },
    masodlagos: { hatter: 'transparent', keret: szinek.keret, szoveg: szinek.szoveg },
    veszelyes: { hatter: 'transparent', keret: szinek.veszely, szoveg: szinek.veszely },
  };
  const valtozat = valtozatok[tipus];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.gomb,
        styles[tipus],
        { backgroundColor: valtozat.hatter, borderColor: valtozat.keret },
        style,
        pressed && styles.lenyomva,
      ]}
    >
      <Text style={{ color: valtozat.szoveg }}>{cim}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gomb: {
    padding: tavolsag.m,
    borderRadius: tavolsag.sarok,
    alignItems: 'center',
    justifyContent: 'center',
  },
  elsodleges: {
    borderWidth: 1,
  },
  masodlagos: {
    borderWidth: 1,
  },
  veszelyes: {
    borderWidth: 1,
  },
  lenyomva: {
    opacity: 0.5,
  },
});
