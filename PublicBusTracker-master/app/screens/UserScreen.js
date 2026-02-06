import React, { useState, useContext } from "react";
import { StyleSheet, Text, Switch, View, Button } from "react-native";
import * as Notifications from "expo-notifications";

import { Context as AuthContext } from "../context/AuthContext";

import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-navigation";
import Constants from "expo-constants";

import { ListItem } from "react-native-elements";
import { TouchableOpacity } from "react-native-gesture-handler";

import UserCard from "../components/SettingsComponents/UserInfo";
import RouteSettings from "../components/SettingsComponents/RouteSettings";
import NotificationSettings from "../components/SettingsComponents/NotificationSettings";
import Logout from "../components/SettingsComponents/Logout";
import TrackingSettings from "../components/SettingsComponents/TrackingSettings";
import { url } from "../api/client";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function UserScreen({ navigation }) {
  const {
    state: { user },setNotificationToken
  } = useContext(AuthContext);

  registerForPushNotificationsAsync = async () => {
    if (Constants.isDevice) {
      const {
        status: existingStatus,
      } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        alert("Failed to get push token for push notification!");
        return;
      }
      const token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log(token);
      setNotificationToken( token );
    } else {
      alert("Must use physical device for Push Notifications");
    }

    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }
  };

  return (
    <>
      <SafeAreaView style={styles.safeView}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={{ marginVertical: 0 }}>
            {/* User Information */}
            <UserCard
              name={(() => {
                if (user.role === "BusUser") return user.busOwner;
                else if (user.role === "NormalUser")
                  return user.firstName + " " + user.lastName;
              })()}
              email={user.email}
              avatar={`${url}${user.image}`}
            ></UserCard>

            {user.role === "BusUser" && <TrackingSettings />}

            {user.role === "NormalUser" && (
              <>
                <TouchableOpacity
                  onPress={() => {
                    registerForPushNotificationsAsync();
                    navigation.navigate("TrackBus");
                  }}
                >
                  <ListItem containerStyle={styles.box}>
                    <ListItem.Content>
                      <ListItem.Title
                        style={{
                          fontSize: 20,
                          marginLeft: 15,
                          fontWeight: "bold",
                        }}
                      >
                        Track Bus
                      </ListItem.Title>
                      <ListItem.Subtitle
                        style={{ fontSize: 17, marginLeft: 15 }}
                      >
                        Enter bus tracking mode.
                      </ListItem.Subtitle>
                    </ListItem.Content>
                  </ListItem>
                </TouchableOpacity>
              </>
            )}
            <Logout />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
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
});
