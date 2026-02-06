import React from "react";
import {} from "@react-navigation/stack";

import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import RegistrationForm from "../components/RegistrationForm";

import LoginScreen from "../screens/LoginScreen";

const Tabs = createMaterialTopTabNavigator();

const Navigator = () => (
  <Tabs.Navigator tabBarPosition="top">
    <Tabs.Screen name="Login" component={LoginScreen} />
    <Tabs.Screen name="Registration" component={RegistrationForm} />
  </Tabs.Navigator>
);

export default Navigator;
