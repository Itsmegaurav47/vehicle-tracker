import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Modal,
  FlatList,
  Platform,
  Text,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import PickerItem from "./PickerItem";
import { Entypo } from "@expo/vector-icons";

import colors from "../../config/colors";

function DropDownMenu({
  icon,
  items,
  onSelectItem,
  placeholder,
  selectedItem,
  error,
  retryfunc,
}) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>
        <View style={styles.container}>
          {icon && (
            <MaterialCommunityIcons
              name={icon}
              size={20}
              color={colors.dropdownIcon}
              style={styles.icon}
            />
          )}
          <Text style={styles.text}>
            {selectedItem ? selectedItem.label : placeholder}
          </Text>
          <MaterialCommunityIcons
            name="chevron-down"
            size={20}
            color={colors.dropdownIcon}
          />
        </View>
      </TouchableWithoutFeedback>

      <Modal visible={modalVisible} animationType="slide">
        <TouchableOpacity
          style={styles.crossicon}
          onPress={() => setModalVisible(false)}
        >
          <Entypo name="cross" size={45} color={colors.closeicon} />
        </TouchableOpacity>
        {error && (
          <>
            <Text
              style={{
                fontSize: 20,
                color: colors.blue,
                alignSelf: "center",
                paddingVertical: 20,
              }}
            >
              Couldn't retrieve data !
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: colors.bottonbackground,
                borderRadius: 25,
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
                padding: 15,
                width: "30%",
              }}
              onPress={retryfunc}
            >
              <Text style={{ fontSize: 15 }}>Retry</Text>
            </TouchableOpacity>
          </>
        )}
        <View>
          <FlatList
            data={items}
            keyExtractor={(item) => item.value.toString()}
            renderItem={({ item }) => (
              <PickerItem
                label={item.label}
                onPress={() => {
                  setModalVisible(false);
                  onSelectItem(item);
                }}
              />
            )}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundgray,
    borderRadius: 25,
    borderColor: "silver",
    borderWidth: 1,
    flexDirection: "row",
    width: "100%",
    padding: 15,
    marginVertical: 10,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    flex: 1,
    color: colors.black,
    fontSize: 15,
    fontFamily: Platform.OS === "android" ? "Roboto" : "Avenir",
  },
  crossicon: {
    alignSelf: "flex-end",
    marginTop: 10,
    marginRight: 10,
  },
});

export default DropDownMenu;
