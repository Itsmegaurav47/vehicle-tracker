import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, Text } from "react-native-elements";

const JoinScreen = ({ navigation }) => {

  return (
    <View style={styles.container}>
      <Card>
        <TouchableOpacity onPress={() => navigation.push("JoinForm")}>
          <Text h5 style={styles.link}>
            Click here to Join us.If you're the owner of the bus.
          </Text>
        </TouchableOpacity>
      </Card>
    </View>
  );
};

export default JoinScreen;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  link: {
    color: "blue",
  },
});
