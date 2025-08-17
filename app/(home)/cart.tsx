import React from 'react'
import { FlatList, Image, View } from 'react-native'

import Button from '@/components/ui/Button'
import CardCart from '@/components/ui/CardCart'
import Text from '@/components/ui/Text'
import Title from '@/components/ui/Title'
import { TextInput } from 'react-native-paper'
import { styles } from '../index'

function Cart() {
  const items = [
    {id: 1,name: 'Dry food', brand: 'Life cat', image: require('@/assets/images/pet-food-1.jpg'), price: 30,size: 10, amount: 2},
    {id: 2,name: 'Wet food', brand: 'Me-O', image: require('@/assets/images/pet-food-2.jpg'), price: 30,size: 5, amount: 2},
    {id: 3,name: 'Treat', brand: 'Whiskas', image: require('@/assets/images/pet-food-3.jpg'), price: 30,size: 2, amount: 2},
    {id: 4,name: 'Vitamin', brand: 'Me-O', image: require('@/assets/images/pet-food-4.jpg'), price: 30,size: 10, amount: 2},
    {id: 5,name: 'Tuna', brand: 'Life cat', image: require('@/assets/images/pet-food-1.jpg'), price: 30,size: 6, amount: 2},
  ]

  return (
    <View style={{...styles.my24, flex: 1, paddingBottom: 60}}>
      <View style={{ ...styles.rowSpaceBetween, ...styles.mb8}}>
        <View style={{...styles.row, alignItems: 'center'}}>
          <View style={{ width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
            <Image source={require('@/assets/images/icons/back-black.png')} style={styles.smallIcon}/>
          </View>
          <Title style={styles.mx8} content={'Cart'} bold/>
        </View>
        <View style={styles.row}>
          <View style={{ ...styles.mx8, width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
            <Image source={require('@/assets/images/icons/delete-black.png')} style={styles.smallIcon}/>
          </View>
          <View style={{ width: 46, height: 46, backgroundColor: '#FFF', borderRadius: 50, justifyContent: 'center', alignItems: 'center'}}>
            <Image source={require('@/assets/images/icons/share.png')} style={styles.smallIcon}/>
          </View>
        </View>
      </View>
      <FlatList
        data={items}
        renderItem={({item})=> <CardCart item={item} />}
        keyExtractor={item => item.id.toString()}
      />
      <View style={{...styles.rowSpaceBetween, alignItems: 'center', ...styles.bgWhite, ...styles.p8, borderRadius: 28 }}>
        <Image source={require('@/assets/images/icons/percent.png')} style={styles.xsIcon} />
        <TextInput placeholder='Enter Promo Code' underlineColor='transparent' 
          contentStyle={{ paddingLeft: 0}}
          theme={{ colors: { primary: 'transparent'}}}
          style={{ flex: 1, ...styles.mx8, ...styles.bgWhite, height: 'auto'}}/>
        <Button text={'Apply'}/>
      </View>
      <View style={styles.rowSpaceBetween}>
        <Text content={'Sub Total'} />
        <Text content={'$100.97'} bold />
      </View>
      <View style={styles.rowSpaceBetween}>
        <Text content={'Total'} />
        <Text content={'$110.97'} bold />
      </View>
      <Button style={{ position: 'absolute', bottom: 0, width: '100%'}} text='Checkout' onPress={()=>{}}/>
    </View>
  )
}

export default Cart