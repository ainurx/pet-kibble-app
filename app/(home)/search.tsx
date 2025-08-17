import { useRouter } from 'expo-router'
import React from 'react'

import { FlatList, Image, SafeAreaView, StyleSheet, View } from 'react-native'
import { IconButton, TextInput } from 'react-native-paper'

import CardItem from '@/components/ui/CardItem'
import { styles } from '../index'

const searchStyles = StyleSheet.create({
  iconButton: {
    ...styles.bgWhite,
    width: 46,
    height: 46,
    marginLeft: 0,
    borderRadius: '50%'
  },
  closeIcon: {
    marginLeft: 0,
    width: 'auto',
    height: 'auto'
  },
  searchInput: {
    ...styles.mx8,
    ...styles.bgWhite,
    flex: 1,
    height: 'auto'
  }
})

const products = [
    { id: 1,name: 'me-O', image: require('@/assets/images/pet-food-1.jpg'),averageReview: 4.5,totalSales: 100, price: 23.33, discount: 25 },
    { id: 2,name: 'Wiskas', image: require('@/assets/images/pet-food-2.jpg'),averageReview: 5,totalSales: 1300, price: 42.23, discount:  null},
    { id: 3,name: 'Life cat', image: require('@/assets/images/pet-food-3.jpg'),averageReview: 4,totalSales: 500, price: 40, discount:  null},
    { id: 4,name: 'Proplan', image: require('@/assets/images/pet-food-4.jpg'),averageReview: 3,totalSales: 100, price: 100, discount:  10},
    { id: 5,name: 'me-O', image: require('@/assets/images/pet-food-1.jpg'),averageReview: 4.5,totalSales: 100, price: 23.33, discount: 25 },
    { id: 6,name: 'Wiskas', image: require('@/assets/images/pet-food-2.jpg'),averageReview: 5,totalSales: 1300, price: 42.23, discount:  null},
    { id: 7,name: 'Life cat', image: require('@/assets/images/pet-food-3.jpg'),averageReview: 4,totalSales: 500, price: 40, discount:  null},
    { id: 8,name: 'Proplan', image: require('@/assets/images/pet-food-4.jpg'),averageReview: 3,totalSales: 100, price: 100, discount:  10},
    { id: 9,name: 'me-O', image: require('@/assets/images/pet-food-1.jpg'),averageReview: 4.5,totalSales: 100, price: 23.33, discount: 25 },
    { id: 10,name: 'Wiskas', image: require('@/assets/images/pet-food-2.jpg'),averageReview: 5,totalSales: 1300, price: 42.23, discount:  null},
    { id: 11,name: 'Life cat', image: require('@/assets/images/pet-food-3.jpg'),averageReview: 4,totalSales: 500, price: 40, discount:  null},
    { id: 12,name: 'Proplan', image: require('@/assets/images/pet-food-4.jpg'),averageReview: 3,totalSales: 100, price: 100, discount:  10}
]

function Search() {
  const router = useRouter()
  return (
    <SafeAreaView style={{ flex: 1, ...styles.my24 }}>
      <View style={styles.row}>
        <IconButton 
          iconColor='#000'
          icon={require('@/assets/images/icons/back-black.png')}
          onPress={()=> router.push('/(home)')} 
          rippleColor={'#FAFAFA'} 
          style={searchStyles.iconButton}
        />
        <View style={{...styles.rowSpaceBetween, flex: 1, alignItems: 'center', ...styles.bgWhite, height: 48, marginVertical: 'auto', ...styles.p8, borderRadius: 28 }}>
          <Image source={require('@/assets/images/icons/search.png')} style={styles.xsIcon} />
          <TextInput placeholder='Enter Promo Code' underlineColor='transparent' 
            contentStyle={{ paddingLeft: 0}}
            // theme={{ colors: { primary: 'transparent'}}}
            style={searchStyles.searchInput}/>
          <IconButton 
            iconColor='#000'
            icon={require('@/assets/images/icons/close.png')}
            onPress={()=> {}} 
            rippleColor={'#FAFAFA'} 
            style={searchStyles.closeIcon}
          />
        </View>
      </View>
      <View>
        <IconButton 
          iconColor='#000'
          icon={require('@/assets/images/icons/settings.png')}
          onPress={()=> router.push('/(home)')} 
          rippleColor={'#FAFAFA'} 
          style={searchStyles.iconButton}
        />
      </View>
      <FlatList 
        data={products}
        renderItem={({item}) => <CardItem item={item} style={{ margin: 8}}/>}
        keyExtractor={item => `${item.id}-${item.name}`}
        numColumns={2}
        contentContainerStyle={{ margin: 'auto' }}
      />
    </SafeAreaView>
  )
}

export default Search