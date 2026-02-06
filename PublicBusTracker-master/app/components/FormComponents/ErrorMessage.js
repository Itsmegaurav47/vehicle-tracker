import React from "react";
import { StyleSheet, Text, View, Platform } from "react-native";

import colors from "../../config/colors";

export default function ErrorMessage({ visible, error }) {
  if (!visible || !error) return null;
  return <Text style={styles.text}>{error}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: colors.blue,
    fontSize: 15,
    fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
  },
});
