import { useContext } from 'react';
import { StyleSheet } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import Gomb from './Gomb';

export default function TemaValtoGomb() {
  const { tema, valt } = useContext(TemaContext);

  return (
    <Gomb
      cim={tema === 'vilagos' ? 'Sötét téma' : 'Világos téma'}
      onPress={valt}
      tipus="masodlagos"
      style={styles.gomb}
    />
  );
}

const styles = StyleSheet.create({
  gomb: {
    alignSelf: 'flex-start',
  },
});
