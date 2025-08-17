import React from 'react'
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native'
import { IconButton } from 'react-native-paper'

import { styles } from '@/app/index'
import Text from './Text'
import Title from './Title'

interface ICardCart{
  item: {
    image: ImageSourcePropType ,
    name: string,
    brand: string,
    price: number,
    size: number,
    amount: number
  }
}

const cardStyle = StyleSheet.create({
  card: {
    ...styles.row, 
    ...styles.bgWhite, 
    ...styles.my8,
    padding: 18,
    borderRadius: 12
  }
})

const CardCart: React.FC<ICardCart> = ({item}) => {
  return (
    <View style={cardStyle.card}>
        <Image source={item.image} style={{ width: 120, height: 164 }}/>
        <View style={{...styles.ml12, flex: 1}}>
          <Title content={item.name}/>
          <Text content={item.brand} color='129990' />
          <Text content={`Size: ${item.size} Lbs`} />
          <Text content={`$${item.price}`} bold/>
          <View style={{...styles.rowSpaceBetween}}>
            <View style={{...styles.row, alignItems: 'center'}}>
              <IconButton icon={require('@/assets/images/icons/minus-sign.png')}onPress={()=>{}} rippleColor={'#FAFAFA'} style={{ borderWidth: 1, borderColor: 'black'}}/>
              <Text content={item.amount} style={styles.mx8}/>
              <IconButton icon={require('@/assets/images/icons/add-colored.png')}  iconColor='#F97A00' onPress={()=>{}} rippleColor={'#FAFAFA'} style={{ borderWidth: 1, borderColor: '#F97A00'}}/>
            </View>
            <IconButton icon={require('@/assets/images/icons/delete.png')}onPress={()=>{}} rippleColor={'#FAFAFA'} style={{ borderWidth: 1, borderColor: 'black'}}/>
          </View>
        </View>
    </View>
  )
}

export default CardCart