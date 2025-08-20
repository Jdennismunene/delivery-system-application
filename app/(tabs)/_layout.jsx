import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";


const TabsLayout = () => {
    return (
        <Tabs 
        screenOptions={({route}) => ({
            tabBarIcon: ({color, size}) =>  {
                let iconName = 'home';

                if (route.name === 'Home/index')  iconName = 'home';
                else if(route.name === 'Menu/index') iconName = 'restaurant';
                else if(route.name === 'Cart/index') iconName = 'cart';
                else if (route.name === 'Profile/index') iconName = 'person';

                return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarShowLabel: false,
            tabBarActiveTintColor: 'green',
            tabBarInactiveTintColor: '#fff',
            headerShown: false
        })}
        >
            <Tabs.Screen name="Home/index" options={{title: 'Home'}} />
            <Tabs.Screen name="Menu/index" options={{title: 'Menu'}} />
            <Tabs.Screen name="Cart/index" options={{title: 'Cart'}} />
            <Tabs.Screen name="Profile/index" options={{title: 'Profile'}} />

        </Tabs>
    )
}

export default TabsLayout;