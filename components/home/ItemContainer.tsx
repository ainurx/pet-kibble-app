import React from 'react'
import { FlatList } from 'react-native'

import { styles } from '@/app/index'
import CardItem from '../ui/CardItem'

const products = [
    { id: 1,name: 'me-O', image: require('@/assets/images/pet-food-1.jpg'),averageReview: 4.5,totalSales: 100, price: 23.33, discount: 25 },
    { id: 2,name: 'Wiskas', image: require('@/assets/images/pet-food-2.jpg'),averageReview: 5,totalSales: 1300, price: 42.23, discount:  null},
    { id: 3,name: 'Life cat', image: require('@/assets/images/pet-food-3.jpg'),averageReview: 4,totalSales: 500, price: 40, discount:  null},
    { id: 4,name: 'Proplan', image: require('@/assets/images/pet-food-4.jpg'),averageReview: 3,totalSales: 100, price: 100, discount:  10}
]

function ItemContainer() {
  return (
    <FlatList
        data={products}
        renderItem={({item})=> <CardItem item={item}/>}
        keyExtractor={item=> `${item.id}-${item.name}`}
        horizontal
        style={styles.pb8}
    />
    // <View>
    //     {
    //         _.map(products, (product, index)=>(
    //             <CardItem item={product} key={index}/>

    //         ))
    //     }
    // </View>
  )
}

export default ItemContainer