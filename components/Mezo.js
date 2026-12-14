import { useContext } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { tavolsag } from '../theme';

export default function Mezo({ hibas, style, ...props }) {
  const { szinek } = useContext(TemaContext);

  return (
    <TextInput
      style={[
        styles.mezo,
        { color: szinek.szoveg, backgroundColor: szinek.kartya, borderColor: szinek.keret },
        hibas && { borderColor: szinek.veszely },
        style,
      ]}
      placeholderTextColor={szinek.szurke}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  mezo: {
    borderWidth: 1,
    borderRadius: tavolsag.sarok,
    padding: tavolsag.m,
  },
});
