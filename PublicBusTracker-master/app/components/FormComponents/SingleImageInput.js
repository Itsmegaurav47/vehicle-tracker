import React, { useRef } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useFormikContext } from "formik";

import ErrorMessage from "./ErrorMessage";
import ImageInput from "./ImageInput";

function ImagePickerComponent({ name }) {
  const { errors, setFieldValue, touched, values } = useFormikContext();
  const imageUri = values[name];

  const handleAdd = (uri) => {
    setFieldValue(name, uri);
  };

  const handleRemove = () => {
    setFieldValue(name, null);
  };

  return (
    <>
      <View style={styles.container}>
        {imageUri ? (
          <View style={styles.image}>
            <ImageInput
              imageUri={imageUri}
              onChangeImage={handleRemove}
            />
          </View>
        ) : (
          <ImageInput onChangeImage={handleAdd} />
        )}
      </View>
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </>
  );
}

const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
    },
    image: {
      marginRight: 10,
    },
  });

export default ImagePickerComponent;
