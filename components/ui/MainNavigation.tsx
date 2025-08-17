import { Route, useRouter } from "expo-router";
import { useState } from "react";
import { Image } from "react-native";
import { BottomNavigation } from "react-native-paper";

import Text, { textVariant } from "./Text";

function MainNavigation() {
    const router = useRouter()
    const [menuIndex, setMenuIndex] = useState(0);

    const routes = [
    { key: '', title: 'Home', icon: require('../../assets/images/icons/home.png'), activeIcon: require('../../assets/images/icons/home-green.png') },
    { key: 'cart', title: 'Cart', icon: require('../../assets/images/icons/cart.png'), activeIcon: require('../../assets/images/icons/cart-green.png') },
    { key: 'wishlist', title: 'Wishlist', icon: require('../../assets/images/icons/heart.png'), activeIcon: require('../../assets/images/icons/heart-green.png') },
    { key: 'chat', title: 'Chat', icon: require('../../assets/images/icons/chat.png'), activeIcon: require('../../assets/images/icons/chat-green.png') },
    { key: 'profile', title: 'Profile', icon: require('../../assets/images/icons/user.png'), activeIcon: require('../../assets/images/icons/user-green.png') },
    ];

    const onNavigate = ({route}: {route: {key: string}}) =>{
        const newIndex = routes.findIndex((r) => r.key === route.key);
        if (newIndex !== -1) {
            router.push(`/${route.key}` as Route)
            setMenuIndex(newIndex);
        }
    }

    return (
        <BottomNavigation.Bar
            navigationState={{ index: 0, routes }}
            onTabPress={onNavigate}
            renderIcon={({ route }) => (
                <Image 
                    source={routes.findIndex((r) => r.key === route.key) === menuIndex ? route.activeIcon : route.icon}
                    style={{
                        width: 24,
                        height: 24
                    }}
                />
            )}
            renderLabel={({route, focused })=> 
                <Text 
                content={route.title} 
                align='center'
                variant={textVariant.Small}
                color={routes.findIndex((r) => r.key === route.key) === menuIndex ? '129990' : 'A5A5A5'}
                />
            }
            activeIndicatorStyle={{ backgroundColor: 'transparent'}}
        />
    )
}

export default MainNavigation