import { Assets as NavigationAssets } from '@react-navigation/elements';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { Asset } from 'expo-asset';
import { createURL } from 'expo-linking';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { useColorScheme } from 'react-native';
import Navigation from './navigation';
import { useFonts } from 'expo-font';

Asset.loadAsync([
  ...NavigationAssets,
  require('./assets/newspaper.png'),
  require('./assets/bell.png'),
]);

SplashScreen.preventAutoHideAsync();

const prefix = createURL('/');

export function App() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    'light': require('../assets/fonts/Switzer-Light.otf'),
    'regular': require('../assets/fonts/Switzer-Regular.otf'),
    "medium": require('../assets/fonts/Switzer-Medium.otf'),
    "semiBold": require('../assets/fonts/Switzer-Semibold.otf'),
    'bold': require('../assets/fonts/Switzer-Bold.otf'),
  });

  const theme = colorScheme === 'dark' ? DarkTheme : DefaultTheme

  return (
    <NavigationContainer
      theme={DarkTheme}
      linking={{
        enabled: 'auto',
        prefixes: [prefix],
      }}
      onReady={() => {
        SplashScreen.hideAsync();
      }}
    >
      <Navigation />
    </NavigationContainer>
  );
}
