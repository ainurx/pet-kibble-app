import { Stack } from 'expo-router';
import { View } from 'react-native';

import MainNavigation from '@/components/ui/MainNavigation';

import { styles } from '../index';

function RootLayout() {

  return (
    <>
      <View style={{...styles.px18, flex: 1}}>
        <Stack initialRouteName='index' screenOptions={{ headerShown: false }}>
              <Stack.Screen name='index'/>
              <Stack.Screen name='cart'/>
              <Stack.Screen name='checkout'/>
              <Stack.Screen name='wishlist'/>
              <Stack.Screen name='chat'/>
              <Stack.Screen name='profile'/>
        </Stack>
      </View>
      <MainNavigation/>
    </>
  )
}

export default RootLayout