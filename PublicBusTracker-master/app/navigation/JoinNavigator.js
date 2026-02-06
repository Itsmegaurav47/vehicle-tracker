import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import JoinScreen from "../screens/JoinScreen";
import JoinFormScreen from "../screens/JoinFormScreen";

const Stack = createStackNavigator();

export default () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Join"
      component={JoinScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="JoinForm"
      component={JoinFormScreen}
      options={{ headerShown: true }}
    ></Stack.Screen>
  </Stack.Navigator>
);
