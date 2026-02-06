import React, { useState, useContext } from "react";
import { StyleSheet, Text, Switch, View, Button } from "react-native";

import { TouchableOpacity, ScrollView } from "react-native-gesture-handler";
import { Entypo } from "@expo/vector-icons";
import Constants from "expo-constants";

import { Context as UserContext } from "../../context/AuthContext";

export default function RouteSettings({ navigation }) {

  const {
    state: {
      user:{trackingParams: { busRoute,busStop }},
    },
  } = useContext(UserContext);
  return (
    <View style={styles.box}>
      <Text style={styles.h1}>Route Settings</Text>
      <TouchableOpacity
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingBottom: 20,
        }}
        onPress={() => navigation.navigate("RouteSelection")}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.titleText}>Bus Route</Text>
          <Text style={styles.subText}>{`${busRoute?busRoute.name:"Select your Bus Route"}`}</Text>
        </View>
        <Entypo
          name="chevron-right"
          size={24}
          color="black"
          style={{ alignSelf: "center" }}
        />
      </TouchableOpacity>

      <View style={styles.separator}></View>

      {/* Bus Stop */}
      <TouchableOpacity
        onPress={() => navigation.navigate("BusStopSelection")}
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingBottom: 20,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.titleText}>Bus Stop</Text>
          <Text style={styles.subText}>{`${(busStop ) ?busStop.name:"Select your Bus Stop"}`}</Text>
        </View>
        <Entypo
          name="chevron-right"
          size={24}
          color="black"
          style={{ alignSelf: "center" }}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safeView: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
  },
  container: {
    backgroundColor: "transparent",
    justifyContent: "center",
  },
  // container: {
  //   justifyContent: "center",
  //   flex: 1,
  //   flexDirection: "column",
  //   alignItems: "center",
  // },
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
  separator: {
    height: 1,
    width: "90%",
    backgroundColor: "#CED0CE",
    marginHorizontal: "5%",
    marginBottom: 20,
  },
  h1: {
    fontWeight: "bold",
    fontSize: 20,
    marginHorizontal: 20,
    marginVertical: 15,
  },
  h2: {
    fontWeight: "bold",
    fontSize: 18,
    marginHorizontal: 20,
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
});
