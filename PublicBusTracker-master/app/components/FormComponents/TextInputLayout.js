import React, { useState } from "react";
import { View, TextInput, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native-gesture-handler";

import colors from "../../config/colors";

function TextInputLayout({ toggleicon = false, icon, ...otherProps }) {
  const [secent, setSecent] = useState(toggleicon);

  const showPassword = () => {
    secent ? setSecent(false) : setSecent(true);
  };
  return (
    <View style={styles.container}>
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color={colors.primary}
          style={styles.icon}
        />
      )}
      <TextInput
        style={styles.inputtext}
        secureTextEntry={secent}
        {...otherProps}
      />
      {}
      {toggleicon && (
        <TouchableOpacity onPress={showPassword}>
          <Ionicons
            name={"ios-eye"}
            size={20}
            color={colors.texticon}
            style={styles.iconright}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.textinputbackground,
    borderWidth: 1,
    borderColor: colors.silverborder,
    borderRadius: 25,
    flexDirection: "row",
    width: "100%",
    padding: 10,
    marginVertical: 10,
  },
  icon: {
    marginRight: 10,
    justifyContent: "flex-start",
    top: 4,
  },
  iconright: {
    marginRight: 10,
    justifyContent: "flex-end",
    top: 4,
  },
  inputtext: {
    flex: 1,
    color: colors.black,
    fontSize: 15,
  },
});

export default TextInputLayout;
