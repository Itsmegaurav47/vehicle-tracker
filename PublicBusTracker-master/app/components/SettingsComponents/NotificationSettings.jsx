import React, { useState, useContext, useEffect } from "react";
import { StyleSheet, Text, Switch, View, Button } from "react-native";

import {Context as AuthContext} from "../../context/AuthContext";

import { TouchableOpacity } from "react-native-gesture-handler";
import { Entypo } from "@expo/vector-icons";
import Constants from "expo-constants";

const trackColor = { false: "#767577", true: "#81b0ff" };
const thumbColor = { false: "#f4f3f4", true: "#00008b" };

export default function NotificationSettings() {
  const {
    state: { user:{trackingParams:{active}} },
    setActive,syncActive
  } = useContext(AuthContext);

  const handleLogOut = () => {
    signout();
  };

  const [isEnabled, setIsEnabled] = useState({
    busStop:active ,
    busTime: false,
    busDistance: false,
  });

  const [isCollapsed, setIsCollapsed] = useState({
    busStop: true,
    busTime: true,
    busDistance: true,
  });
  const toggleSwitch = (key) => {
    isEnabled[key] = !isEnabled[key];
    setActive(!isEnabled[key]);
    setIsEnabled({ ...isEnabled });
    syncActive();
  };


  const toggleCollapse = (para) => {
    for (let key in isCollapsed) {
      if (key == para) isCollapsed[key] = !isCollapsed[key];
      else isCollapsed[key] = true;
    }
    setIsCollapsed({ ...isCollapsed });
  };

  return (
    <View style={{ marginVertical: 0 }}>
      <View style={styles.box}>
        <Text style={styles.h1}>Notification Settings</Text>

        {isCollapsed.busStop ? (
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingBottom: 20,
            }}
            onPress={() => toggleCollapse("busStop")}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.titleText}>Bus Stop Notifications</Text>
              <Text style={styles.subText}>
                Based on arrival of bus in your selected bus stop
              </Text>
            </View>
            <Entypo
              name="chevron-right"
              size={24}
              color="black"
              style={{ alignSelf: "center" }}
            />
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingBottom: 20,
              }}
              onPress={() => toggleCollapse("busStop")}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.h2}>Bus Stop Notifications</Text>
              </View>
              <Entypo
                name="chevron-down"
                size={24}
                color="black"
                style={{ alignSelf: "center" }}
              />
            </TouchableOpacity>

            <View style={{ marginLeft: 20 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>Enable Notifications</Text>
                  <Text style={styles.subText}>
                    Switch to enable or disable
                  </Text>
                </View>
                <Switch
                  trackColor={trackColor}
                  thumbColor={
                    isEnabled.busStop ? thumbColor.true : thumbColor.false
                  }
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={() => {
                    toggleSwitch("busStop");
                  }}
                  value={isEnabled.busStop}
                />
              </View>

              <View style={styles.separator}></View>

              {/*<TouchableOpacity
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>Bus Stops to Notify</Text>
                  <Text style={styles.subText}>
                    List of bus stops that you would like to get notification
                    for
                  </Text>
                </View>
                <Entypo
                  name="chevron-right"
                  size={24}
                  color="black"
                  style={{ alignSelf: "center" }}
                />
              </TouchableOpacity>*/}
            </View>
          </>
        )}

        {/* <View style={styles.separator}></View> */}

        {/*{isCollapsed.busTime ? (
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingBottom: 20,
            }}
            onPress={() => toggleCollapse("busTime")}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.titleText}>Bus Time Notifications</Text>
              <Text style={styles.subText}>
                Based on time taken for the bus to reach your stop
              </Text>
            </View>
            <Entypo
              name="chevron-right"
              size={24}
              color="black"
              style={{ alignSelf: "center" }}
            />
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingBottom: 20,
              }}
              onPress={() => toggleCollapse("busTime")}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.h2}>Bus Time Notifications</Text>
              </View>
              <Entypo
                name="chevron-down"
                size={24}
                color="black"
                style={{ alignSelf: "center" }}
              />
            </TouchableOpacity>

            <View style={{ marginLeft: 20 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>Enable Notifications</Text>
                  <Text style={styles.subText}>
                    Switch to enable or disable
                  </Text>
                </View>
                <Switch
                  trackColor={trackColor}
                  thumbColor={
                    isEnabled.busTime ? thumbColor.true : thumbColor.false
                  }
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={() => {
                    toggleSwitch("busTime");
                  }}
                  value={isEnabled.busTime}
                />
              </View>

              <View style={styles.separator}></View>

              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>
                    Notify before arrival at stop
                  </Text>
                  <Text style={styles.subText}>
                    List of bus stops that you would like to get notification
                    for
                  </Text>
                </View>
                <Entypo
                  name="chevron-right"
                  size={24}
                  color="black"
                  style={{ alignSelf: "center" }}
                />
              </TouchableOpacity>
            </View>
          </>
        )}

        <View style={styles.separator}></View>

        {isCollapsed.busDistance ? (
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingBottom: 20,
            }}
            onPress={() => toggleCollapse("busDistance")}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.titleText}>Bus Distance Notifications</Text>
              <Text style={styles.subText}>
                Based on distance between your bus stop and the bus location
              </Text>
            </View>
            <Entypo
              name="chevron-right"
              size={24}
              color="black"
              style={{ alignSelf: "center" }}
            />
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingBottom: 20,
              }}
              onPress={() => toggleCollapse("busDistance")}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.h2}>Bus Distance Notifications</Text>
              </View>
              <Entypo
                name="chevron-down"
                size={24}
                color="black"
                style={{ alignSelf: "center" }}
              />
            </TouchableOpacity>

            <View style={{ marginLeft: 20 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>Enable Notifications</Text>
                  <Text style={styles.subText}>
                    Switch to enable or disable
                  </Text>
                </View>
                <Switch
                  trackColor={trackColor}
                  thumbColor={
                    isEnabled.busDistance ? thumbColor.true : thumbColor.false
                  }
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={() => {
                    toggleSwitch("busDistance");
                  }}
                  value={isEnabled.busDistance}
                />
              </View>

              <View style={styles.separator}></View>

              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.titleText}>Lorem ipsum dolor</Text>
                  <Text style={styles.subText}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  </Text>
                </View>
                <Entypo
                  name="chevron-right"
                  size={24}
                  color="black"
                  style={{ alignSelf: "center" }}
                />
              </TouchableOpacity>
            </View>
          </>
        )}*/}
      </View>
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
