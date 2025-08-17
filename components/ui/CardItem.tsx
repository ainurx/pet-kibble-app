import React from 'react'

import { Badge, Card, IconButton } from 'react-native-paper'

import { styles } from '@/app/index'
import _ from 'lodash'
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native'
import Text from './Text'
import Title, { textVariant } from './Title'

const cardStyle = StyleSheet.create({
    badge: {
        backgroundColor: 'yellow',
        position: 'absolute', zIndex: 1, left: 8, top: 8,
        color: 'green',
        borderRadius: 2
    }
}) 

interface IItem {
    item: {
        discount: number | null,
        image: ImageSourcePropType ,
        name: string,
        price: number,
        averageReview: number,
        totalSales: number
    },
    style?: object,
}

const  CardItem: React.FC<IItem> = ({item, style = {}}) => {
  return (
    <Card style={{ ...styles.mx8, width: 158, ...style }}>
        { !_.isNull(item.discount) && (
            <Badge
                style={cardStyle.badge}
            >{`${item.discount}% OFF`}</Badge>
        )}
        <Card.Cover source={item.image}/>
        <Card.Content>
            <Title content={item.name} bold variant={textVariant.Small}/>
            <View style={{...styles.row, ...styles.my4}}>
                <Image source={require('@/assets/images/icons/star.png')} style={{ ...styles.xsIcon, marginVertical: 'auto'}}/>
                <Text content={`${item.averageReview} (${item.totalSales})`} style={styles.mx8}/>
            </View>
            <View style={{...styles.rowSpaceBetween, alignItems: 'center' }}>
                <Title content={`$${item.price}`} variant={textVariant.Small}/>
                <IconButton 
                    style={{ borderRadius: '50%', backgroundColor: 'orange', marginRight: 0 }}
                    iconColor={'#FFF'}
                    icon={require('@/assets/images/icons/add.png')}
                    onPress={()=> {}}
                />
            </View>
        </Card.Content>
    </Card>
  )
}

export default CardItem