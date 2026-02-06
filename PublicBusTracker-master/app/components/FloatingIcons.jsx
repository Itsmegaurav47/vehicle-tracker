import React from "react";
import { View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

function FloatingIcon({
  name = "account",
  size = 40,
  backgroundColor = "#000",
  iconColor = "#fff",
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor,
        alignItems: "center",
        justifyContent: "center",
        elevation: 6,
        zIndex: 6,
        margin: 10,
      }}
    >
      <MaterialIcons name={name} color={iconColor} size={27}></MaterialIcons>
    </View>
  );
}

export default FloatingIcon;
