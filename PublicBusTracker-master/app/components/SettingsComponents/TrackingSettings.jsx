import React, { useState, useContext } from "react";
import { StyleSheet, Text, Switch, View } from "react-native";

import { Context as UserContext } from "../../context/AuthContext";

import colors from "../../config/colors";

export default function TrackingSettings() {
  const {
    state: { user:{active:sendLocation} },
    setSendLocation,syncActive
  } = useContext(UserContext);

  const toggleSwitch = () => {
    setSendLocation(!sendLocation);
    syncActive();
  };

  return (
    <View style={styles.box}>
      <Text style={styles.h1}>Tracking Settings</Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingBottom: 20,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.titleText}>Enable Tracking</Text>
          <Text style={styles.subText}>
            Switch to enable or disable bus tracking
          </Text>
        </View>
        <Switch
          trackColor={colors.trackColor}
          thumbColor={
            sendLocation ? colors.thumbColor.true : colors.thumbColor.false
          }
          ios_backgroundColor="#3e3e3e"
          onValueChange={() => {
            toggleSwitch();
          }}
          value={sendLocation}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingBottom: 15,
    marginHorizontal: 25,
    marginVertical: 10,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  titleText: {
    fontWeight: "100",
    fontSize: 18,
    marginHorizontal: 20,
  },
  subText: {
    fontWeight: "100",
    fontSize: 17,
    color: "grey",
    marginHorizontal: 20,
  },
  h1: {
    fontWeight: "bold",
    fontSize: 20,
    marginHorizontal: 20,
    marginVertical: 15,
  },
});
