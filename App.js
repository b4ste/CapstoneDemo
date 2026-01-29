import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Homepage from './screens/Homepage';
import Company from './screens/Company';
import Services from './screens/Services';
import Support from './screens/Support';


 const Mscreen = createNativeStackNavigator()  

export default function App() {

 



  return (
    <NavigationContainer>
      
      <Mscreen.Navigator initialRouteName='Homepage' screenOptions={{ headerShown: false }}>

        <Mscreen.Screen name="Homepage" component={Homepage} />
        <Mscreen.Screen name="Company" component={Company} />
        <Mscreen.Screen name="Services" component={Services} />
        <Mscreen.Screen name="Support" component={Support} />

      </Mscreen.Navigator>
    </NavigationContainer>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
