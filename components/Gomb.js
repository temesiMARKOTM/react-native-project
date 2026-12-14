import { useContext } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { tavolsag } from '../theme';

export default function Gomb({ cim, onPress, tipus = 'elsodleges', style }) {
  const { szinek } = useContext(TemaContext);
  const hatterek = {
    elsodleges: szinek.kiemeles,
    masodlagos: szinek.masodlagos,
    veszelyes: szinek.veszely,
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.gomb,
        styles[tipus],
        { backgroundColor: hatterek[tipus], borderColor: szinek.keret },
        style,
        pressed && styles.lenyomva,
      ]}
    >
      <Text style={{ color: szinek.gombSzoveg }}>{cim}</Text>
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
    borderWidth: 0,
  },
  masodlagos: {
    borderWidth: 1,
  },
  veszelyes: {
    borderWidth: 2,
  },
  lenyomva: {
    opacity: 0.5,
  },
});
