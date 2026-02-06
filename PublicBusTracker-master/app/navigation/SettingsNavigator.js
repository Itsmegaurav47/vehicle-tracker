import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import UserScreen from "../screens/UserScreen";
import RouteSelectionScreen from "../screens/RouteSelectionScreen";
import BusStopSelectionScreen from "../screens/BusStopSelectionScreen";

const Stack = createStackNavigator();

export default () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Settings"
      component={UserScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="RouteSelection"
      component={RouteSelectionScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="BusStopSelection"
      component={BusStopSelectionScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
  </Stack.Navigator>
);
