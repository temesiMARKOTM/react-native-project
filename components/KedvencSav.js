import { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { TemaContext } from '../context/TemaContext';
import { tavolsag } from '../theme';

export default function KedvencSav({ kedvencek }) {
  const { szinek } = useContext(TemaContext);

  if (kedvencek.length === 0) {
    return null;
  }

  return (
    <FlatList
      horizontal
      data={kedvencek}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.sav}
      renderItem={({ item }) => (
        <View style={[styles.kartya, { borderColor: szinek.keret }]}>
          <Text style={{ color: szinek.szoveg }}>{item.cim}</Text>
          <Text style={{ color: szinek.szurke }}>{item.hely}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  sav: {
    gap: tavolsag.s,
  },
  kartya: {
    padding: tavolsag.m,
    borderWidth: 1,
    borderRadius: tavolsag.sarok,
  },
});
