import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Naplo from './components/Naplo';
import { TemaContext } from './context/TemaContext';
import { szinek } from './theme';

export default function App() {
  const rendszerTema = useColorScheme();
  const [tema, setTema] = useState(rendszerTema === 'dark' ? 'sotet' : 'vilagos');

  const ertek = useMemo(
    () => ({
      tema,
      szinek: szinek[tema],
      valt: () => setTema((t) => (t === 'vilagos' ? 'sotet' : 'vilagos')),
    }),
    [tema],
  );

  return (
    <SafeAreaProvider>
      <TemaContext.Provider value={ertek}>
        <Naplo />
        <StatusBar style={tema === 'vilagos' ? 'dark' : 'light'} />
      </TemaContext.Provider>
    </SafeAreaProvider>
  );
}
