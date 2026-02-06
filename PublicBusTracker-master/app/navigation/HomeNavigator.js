import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import SearchListScreen from "../screens/SearchListScreen";
import TrackBusScreen from "../screens/TrackBusScreen";

const Stack = createStackNavigator();

export default () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Welcome"
      component={HomeScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="Search"
      component={SearchScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="SearchList"
      component={SearchListScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
    <Stack.Screen
      name="TrackBus"
      component={TrackBusScreen}
      options={{ headerShown: false }}
    ></Stack.Screen>
  </Stack.Navigator>
);
