import { useContext } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { betumeret, kozos, tavolsag } from '../theme';

export default function Gomb({ cim, onPress, tipus = 'elsodleges', style }) {
  const { szinek } = useContext(TemaContext);
  const temaStilus = {
    elsodleges: { backgroundColor: szinek.kiemeles },
    masodlagos: { borderColor: szinek.keret },
  };
  const feliratSzin = {
    elsodleges: szinek.gombSzoveg,
    masodlagos: szinek.szoveg,
    veszelyes: szinek.veszely,
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.gomb, styles[tipus], temaStilus[tipus], style, pressed && styles.lenyomva]}
    >
      <Text style={{ color: feliratSzin[tipus], fontSize: betumeret.normal }}>{cim}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gomb: {
    padding: tavolsag.m,
    borderRadius: tavolsag.sarok,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  elsodleges: {
    borderColor: 'transparent',
  },
  masodlagos: {
    backgroundColor: 'transparent',
  },
  veszelyes: {
    borderColor: kozos.veszely,
  },
  lenyomva: {
    opacity: 0.5,
  },
});
