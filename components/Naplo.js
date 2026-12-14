import { useCallback, useContext, useState } from 'react';
import { ActivityIndicator, FlatList, SectionList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TemaContext } from '../context/TemaContext';
import useBejegyzesek from '../hooks/useBejegyzesek';
import useSzures from '../hooks/useSzures';
import useUrlap from '../hooks/useUrlap';
import { elrendezes, tavolsag } from '../theme';
import Bejegyzes from './Bejegyzes';
import Kereso from './Kereso';
import ListaFejlec from './ListaFejlec';

function Elvalaszto() {
  const { szinek } = useContext(TemaContext);
  return <View style={[styles.elvalaszto, { backgroundColor: szinek.keret }]} />;
}

export default function Naplo() {
  const { szinek } = useContext(TemaContext);
  const { bejegyzesek, betoltes, frissul, hozzaad, kedvencValt, frissit } = useBejegyzesek();
  const urlap = useUrlap(hozzaad);
  const { width } = useWindowDimensions();
  const oszlopok = width >= elrendezes.toresPont ? 2 : 1;

  const [kereses, setKereses] = useState('');
  const [szuro, setSzuro] = useState('osszes');
  const [csoportos, setCsoportos] = useState(false);

  const { lathato, csoportok } = useSzures(bejegyzesek, kereses, szuro);

  const renderBejegyzes = useCallback(
    ({ item }) => (
      <View style={!csoportos && oszlopok > 1 && styles.oszlop}>
        <Bejegyzes {...item} onKedvencValt={kedvencValt} />
      </View>
    ),
    [csoportos, oszlopok, kedvencValt],
  );

  if (betoltes) {
    return (
      <View style={[styles.kozep, { backgroundColor: szinek.hatter }]}>
        <ActivityIndicator size="large" color={szinek.kiemeles} />
      </View>
    );
  }

  const halvany = [styles.uzenet, { color: szinek.szurke }];
  const listaProps = {
    keyExtractor: (item) => item.id,
    renderItem: renderBejegyzes,
    style: styles.lista,
    contentContainerStyle: styles.tartalom,
    keyboardShouldPersistTaps: 'handled',
    ItemSeparatorComponent: Elvalaszto,
    ListHeaderComponent: (
      <ListaFejlec
        osszes={bejegyzesek.length}
        talalatok={lathato.length}
        kedvencek={bejegyzesek.filter((b) => b.kedvenc)}
        urlap={urlap}
      />
    ),
    ListFooterComponent: <Text style={halvany}>{lathato.length} bejegyzés látható</Text>,
    ListEmptyComponent: (
      <Text style={halvany}>
        {bejegyzesek.length === 0 ? 'Még nincs bejegyzés.' : 'Nincs a keresésnek megfelelő találat.'}
      </Text>
    ),
    refreshing: frissul,
    onRefresh: frissit,
    onEndReached: () => console.log('A lista vége'),
    onEndReachedThreshold: 0.5,
  };

  return (
    <SafeAreaView style={[styles.gyoker, { backgroundColor: szinek.hatter }]}>
      <View style={styles.kereso}>
        <Kereso
          kereses={kereses}
          onKereses={setKereses}
          szuro={szuro}
          onSzuro={setSzuro}
          csoportos={csoportos}
          onCsoportos={() => setCsoportos((c) => !c)}
        />
      </View>

      {csoportos ? (
        <SectionList
          {...listaProps}
          sections={csoportok}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <Text style={[styles.csoportFejlec, { color: szinek.szoveg }]}>
              {section.title} ({section.data.length})
            </Text>
          )}
        />
      ) : (
        <FlatList
          {...listaProps}
          key={oszlopok}
          data={lathato}
          numColumns={oszlopok}
          columnWrapperStyle={oszlopok > 1 ? styles.oszlopSor : null}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gyoker: {
    flex: 1,
  },
  kozep: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kereso: {
    padding: tavolsag.l,
    gap: tavolsag.s,
  },
  lista: {
    flex: 1,
  },
  tartalom: {
    paddingHorizontal: tavolsag.l,
    paddingBottom: tavolsag.l,
  },
  elvalaszto: {
    height: StyleSheet.hairlineWidth,
    marginVertical: tavolsag.xs,
  },
  uzenet: {
    textAlign: 'center',
    padding: tavolsag.l,
  },
  oszlopSor: {
    gap: tavolsag.s,
  },
  oszlop: {
    width: elrendezes.oszlopSzelesseg,
  },
  csoportFejlec: {
    fontWeight: 'bold',
    paddingVertical: tavolsag.s,
  },
});
