import React from "react";
import { StyleSheet, Text, View, Modal } from "react-native";
import * as Progress from "react-native-progress";
import colors from "../../config/colors";

export default function UploadModal({
  onDone = true,
  progress = 0,
  visible = false,
}) {
  return (
    <Modal visible={visible}>
      <View style={styles.container}>
        <Progress.Bar color={"red"} indeterminate={true} width={200} />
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
    color: colors.black,
    fontSize: 30,
    //fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
  },
});
