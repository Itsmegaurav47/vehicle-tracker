import React, { useState, useContext } from "react";
import { StyleSheet, Text, Switch, View, Button } from "react-native";

import { Context as AuthContext } from "../../context/AuthContext";

import { ListItem } from "react-native-elements";
import { TouchableOpacity } from "react-native-gesture-handler";
import Constants from "expo-constants";
import { List } from "react-native-paper";

export default function UserScreen() {
  const {
    state: { user },
    signout,
  } = useContext(AuthContext);
  const handleLogOut = () => {
    signout();
  };

  const [isEnabled, setIsEnabled] = useState({
    busStop: false,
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
    setIsEnabled({ ...isEnabled });
  };

  const toggleCollapse = (para) => {
    for (let key in isCollapsed) {
      if (key == para) isCollapsed[key] = !isCollapsed[key];
      else isCollapsed[key] = true;
    }
    setIsCollapsed({ ...isCollapsed });
  };

  return (
    <TouchableOpacity onPress={handleLogOut}>
      <ListItem containerStyle={styles.box}>
        <ListItem.Content>
          <ListItem.Title
            style={{ fontSize: 20, marginLeft: 15, fontWeight: "bold" }}
          >
            Logout
          </ListItem.Title>
          <ListItem.Subtitle style={{ fontSize: 17, marginLeft: 15 }}>
            You can still view all the buses.
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem>
    </TouchableOpacity>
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
});
