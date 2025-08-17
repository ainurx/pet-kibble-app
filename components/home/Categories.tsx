import React from 'react'
import { Image, StyleSheet, View } from 'react-native'

import _ from 'lodash'
import { Card } from 'react-native-paper'

import { styles as mainStyle } from '@/app/index'
import Text from '../ui/Text'

const data = [
    { category: 'Cat', icon: require('../../assets/images/icons/kitty.png')},
    { category: 'Dog', icon: require('../../assets/images/icons/happy.png')},
    { category: 'Bird', icon: require('../../assets/images/icons/bird.png')},
    { category: 'Fish', icon: require('../../assets/images/icons/fish.png')},
]

const styles = StyleSheet.create({
    image: {
        width: 48,
        height: 48
    },
    card: {
        backgroundColor: 'transparent',
    }
})

function Categories() {
  return (
    <View style={{ ...mainStyle.pv8,...mainStyle.rowSpaceBetween}}>
        {
            _.map(data, (d, index)=>(
                <Card key={index}  elevation={0} style={styles.card}>
                    <Card.Content>
                        <Image 
                            source={d.icon}
                            style={styles.image}    
                        />
                        <Text align='center' content={d.category}/>
                    </Card.Content>
                </Card>
            ))
        }
    </View>
  )
}

export default Categories