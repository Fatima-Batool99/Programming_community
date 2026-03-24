import React from 'react' 
import { Button, SafeAreaView } from "react-native";
import { Text } from "react-native";
import { View } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SignUp from './SignUp'
import ExpertDashboard from './screens/ExpertDashboard';

const SignUpNavigation =()=> {
    const Stack = createNativeStackNavigator();
    const Tab = createBottomTabNavigator();
  return(

    <SafeAreaView>
      
      <NavigationContainer>
            <Stack.Navigator>

         <Stack.Screen
             name="SignUp"
           component={SignUp}
           options={{headerShown:false}}
          />

        <Stack.Screen
           name="ExpertDashboard"
       component={ExpertDashboard}
     />

     <Stack.Screen
        name="StudentDashboard"
      component={StudentDashboard}
        />

     </Stack.Navigator>
        </NavigationContainer>

    </SafeAreaView>
  )




}
export default SignUpNavigation