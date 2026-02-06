import React from "react";
import { StyleSheet, Text, View, Button, ScrollView } from "react-native";
import LoginForm from "../components/LoginForm";
import { FontAwesome5 } from "@expo/vector-icons";

import colors from "../config/colors";

const LoginScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <FontAwesome5
          style={styles.icon}
          name="bus"
          size={80}
          color={colors.primary}
        />
        {/* <Text>Public Bus Tracker</Text> */}
      </View>
      <LoginForm style={styles.login} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    top: "15%",
  },
  icon: {
    justifyContent: "center",
    alignItems: "center",
  },
  login: {
    flex: 1,
  },
});
