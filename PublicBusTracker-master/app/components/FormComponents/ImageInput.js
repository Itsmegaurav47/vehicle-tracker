import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  Alert,
  Modal,
  Text,
  TouchableOpacity,
} from "react-native";
import { Entypo } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import colors from "../../config/colors";

function ImageInput({ imageUri, onChangeImage }) {
  useEffect(() => {
    requestPermission();
    requestCamera();
  }, []);
  const [modalopen, setModal] = useState(false);

  const requestPermission = async () => {
    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!granted) alert("You need to enable permission to access the library.");
  };

  const requestCamera = async () => {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) Alert("You need to enable permission to access the camera.");
  };

  const handlePress = () => {
    if (!imageUri) setModal(true);
    else
      Alert.alert("Delete", "Are you sure you want to delete this image?", [
        { text: "Yes", onPress: () => onChangeImage(null) },
        { text: "No" },
      ]);
  };

  const selectImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.5,
      });
      setModal(false);
      if (!result.cancelled) onChangeImage(result.uri);
    } catch (error) {
      console.log("Error reading an image", error);
    }
  };

  const captureImage = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.5,
      });
      setModal(false);
      if (!result.cancelled) onChangeImage(result.uri);
    } catch (error) {
      console.log("Error capturing an image", error);
    }
  };

  return (
    <>
      <Modal
        visible={modalopen}
        onRequestClose={() => setModal(false)}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalview}>
          <TouchableOpacity style={styles.button} onPress={selectImage}>
            <Text style={styles.text}>Select Image</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={captureImage}>
            <Text style={styles.text}>Capture Image</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setModal(false)}
          >
            <Text style={styles.text}>Close</Text>
          </TouchableOpacity>
          {/* <Button title="select image" onPress={selectImage} />
          <Button title="capture image" onPress={captureImage} />
          <Button title="close" onPress={() => setModal(false)} /> */}
        </View>
      </Modal>
      <TouchableWithoutFeedback onPress={handlePress}>
        <View style={styles.container}>
          {!imageUri && (
            <Entypo color={colors.modalblue} name="images" size={60} />
          )}
          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.image} />
          )}
        </View>
      </TouchableWithoutFeedback>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.purewhite,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.silverborder,
    height: 100,
    justifyContent: "center",
    marginVertical: 10,
    overflow: "hidden",
    width: 100,
  },
  image: {
    height: "100%",
    width: "100%",
  },
  modalview: {
    backgroundColor: colors.modalbackground,
    flex: 1,
    alignContent: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: colors.modalbutton,
    padding: 22,
    height: 15,
    width: "50%",
    alignSelf: "center",
    justifyContent: "center",
    borderColor: "green",
    borderRadius: 10,
    marginVertical: 20,
  },
  text: {
    color: "black",
    fontSize: 18,
    textTransform: "uppercase",
    //fontWeight: "",
    alignSelf: "center",
  },
});

export default ImageInput;
