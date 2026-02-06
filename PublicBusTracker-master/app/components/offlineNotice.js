import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";

import colors from "../config/colors";

const offlineNotice = () => {
  const netInfo = useNetInfo();

  if (netInfo.type !== "unknown" && netInfo.isInternetReachable === false)
    return (
      <View style={styles.container}>
        <Text style={styles.text}> Check your connection. </Text>
      </View>
    );
  return null;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.red,
    height: 50,
    position: "absolute",
    elevation: 1, //for android
    zIndex: 1, //for iOS
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: colors.purewhite,
  },
});
export default offlineNotice;
