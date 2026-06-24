import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Contacts from '../../screens/Contacts';
import Messages from '../../screens/Messages';
import Network from '../../screens/Network';
import Chats from '../../screens/Chats';
import Home from '../../screens/Home';
import CustomTabBar from './CustomTabBar';

const Tab = createBottomTabNavigator();

const Tabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false
            }}
            tabBar={(props) => <CustomTabBar {...props} />}
        >
            <Tab.Screen name='Home' component={Home} />
            <Tab.Screen name='Contacts' component={Contacts} />
            <Tab.Screen name='Messages' component={Messages} />
            <Tab.Screen name='Chats' component={Chats} />
            <Tab.Screen name='Network' component={Network} />
        </Tab.Navigator>
    )
}

export default Tabs