import { useRouter } from 'expo-router'
import React from 'react'
import { Image, View } from 'react-native'

import Button from '@/components/ui/Button'
import Text from '@/components/ui/Text'
import Title from '@/components/ui/Title'
import { styles } from './index'

function Welcome() {
  const router = useRouter()

  return (
    <View style={{ ...styles.wrapper, ...styles.pv18, justifyContent: 'space-between' }}>
        <View style={{ marginVertical: 'auto'}}>
        <Image
          source={require('../assets/images/welcome1.jpg')}
          style={{ width: 214, height: 214, margin: 'auto'}}
        />
          <Title 
            align='center'
            content={`From Bowl to Soul \nWe've Got it All`}
            bold
          />
          <Text 
            align='center'
            content={`Buy the best pet food packed \nwith health and nutrition for \nyour beloved pet`}
          />
        </View>
        <View>
        {/* <View style={{...styles.pBottom, backgroundColor: 'yellow' }}> */}
            <Button style={{ marginVertical: 14}} text='Create Account' onPress={()=> router.push('/(home)')} />
            <Button text='Sign In' variant='outlined' onPress={()=> router.push('/(home)')} />
        </View>
    </View>
  )
}

export default Welcome