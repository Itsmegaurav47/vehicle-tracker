import React from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { ListItem, Avatar } from "react-native-elements";
import { StyleSheet, Text, Switch, View, Button } from "react-native";

const UserInfo = ({ name, avatar, email }) => {
  return (
    <TouchableOpacity>
      <ListItem containerStyle={styles.box}>
        <Avatar
          source={{ uri: avatar }}
          rounded
          size={70}
          title="User"
          showAccessory={false}
        />
        <ListItem.Content>
          <ListItem.Title style={{ fontSize: 20, marginLeft: 10 }}>
            {name}
          </ListItem.Title>
          <ListItem.Subtitle style={{ fontSize: 17, marginLeft: 10 }}>
            {email}
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem>
    </TouchableOpacity>
  );
};

export default UserInfo;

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
});
