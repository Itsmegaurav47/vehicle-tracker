import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import HomeNavigator from "./HomeNavigator";
import UserSettingsNavigator from "./SettingsNavigator";
import UserScreen from "../screens/UserScreen";

import colors from "../config/colors";

const Tab = createBottomTabNavigator();

export default function WithUserNav() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home";
          } else if (route.name === "User") {
            iconName = focused ? "account-settings" : "account-settings";
          }

          // You can return any component that you like here!
          return (
            <MaterialCommunityIcons name={iconName} size={size} color={color} />
          );
        },
      })}
      tabBarOptions={{
        activeTintColor: colors.primary,
        inactiveTintColor: colors.gray,
      }}
    >
      <Tab.Screen name="Home" component={HomeNavigator} />
      <Tab.Screen name="User" component={UserSettingsNavigator} />
    </Tab.Navigator>
  );
}
