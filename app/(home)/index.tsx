import { useRouter } from 'expo-router'
import React from 'react'

import Button from '@/components/ui/Button'
import Title, { textVariant } from '@/components/ui/Title'
import { Image, SafeAreaView, ScrollView, View } from 'react-native'
import { IconButton } from 'react-native-paper'

import Carousel from '@/components/home/Carousel'
import Categories from '@/components/home/Categories'
import ItemContainer from '@/components/home/ItemContainer'
import Text from '@/components/ui/Text'
import { styles } from '../index'

function Index() {
  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1}}>
      <ScrollView>
        <View style={{...styles.my24, flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={styles.row}>
            <View style={{ width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
              <Image source={require('@/assets/images/icons/marker.png')} style={styles.smallIcon}/>
            </View>
            <View style={styles.mx8}>
              <Text content={'Zurich, love road'} bold/>
              <Text content={'Switzerland'}/>
            </View>
          </View>
          <View style={styles.row}>
            {/* <View style={{ ...styles.mx8, width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
              <Image source={require('@/assets/images/icons/search.png')} style={styles.smallIcon} />
            </View> */}
            <IconButton 
              iconColor='#000'
              icon={require('@/assets/images/icons/search.png')}
              onPress={()=> router.push('/(home)/search')} 
              rippleColor={'#FAFAFA'} 
              style={{ ...styles.bgWhite, marginTop: 0, width: 46, height: 46}}
            />
            <View style={{ width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
              <Image source={require('@/assets/images/icons/bell.png')} style={styles.smallIcon} />
            </View>
          </View>
        </View>
        <Carousel/>
        <View style={{ ...styles.rowSpaceBetween }}>
          <Title content={'Categories'} bold variant={textVariant.Small} />
          <Button variant={'text'} text="See All" onPress={()=>{}} />
        </View>
        <Categories/>
        <View style={{ ...styles.rowSpaceBetween }}>
          <Title content={'Top Selling'} bold variant={textVariant.Small} />
          <Button variant={'text'} text="See All" onPress={()=>{}} />
        </View>
        <ItemContainer/>
        <View style={{ ...styles.rowSpaceBetween }}>
          <Title content={'Cat Recommended'} bold variant={textVariant.Small} />
          <Button variant={'text'} text="See All" onPress={()=>{}} />
        </View>
        <ItemContainer/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Index