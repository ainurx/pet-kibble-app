import { Stack } from 'expo-router';
import { DefaultTheme, PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';

const theme = {
  colors: {
    ...DefaultTheme.colors,
    outline: '#129990'
  }
}

export default function RootLayout() {

  return (
    <PaperProvider theme={theme}>
      <Stack initialRouteName='welcome' screenOptions={{ headerShown: false}}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="(home)" />
      </Stack>
    </PaperProvider>
  );
}
