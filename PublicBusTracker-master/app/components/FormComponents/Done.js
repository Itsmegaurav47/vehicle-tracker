import React from "react";
import { StyleSheet, Text, View, Modal } from "react-native";
import LottieView from "lottie-react-native";

export default function Done({ finishFunc, donevisible }) {
  return (
    <Modal visible={donevisible}>
      <View style={styles.container}>
        <LottieView
          autoPlay
          loop={false}
          onAnimationFinish={finishFunc}
          source={require("../../assets/done.json")}
          style={{ width: 150 }}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  text: {
    padding: 20,
    color: "#0c0c0c",
    fontSize: 30,
    //fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
  },
});
