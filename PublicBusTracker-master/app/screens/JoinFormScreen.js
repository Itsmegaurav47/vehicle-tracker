import React from "react";
import { StyleSheet, Text, View, Button, ScrollView } from "react-native";
import BusForm from "../components/BusForm";

const JoinFormScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <BusForm />
    </ScrollView>
  );
};

export default JoinFormScreen;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
});
