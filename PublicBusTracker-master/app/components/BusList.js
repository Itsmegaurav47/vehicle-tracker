import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

import colors from "../config/colors";

const BusList = ({ data, handlePress }) => {
  if (data == null) return null;
  if (!data.length) return null;

  return (
    <View style={styles.container}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        data={data?[{name:"All Buses",_id:"0"},...data,{name:"Sajha",_id:"Sajha"}]:null}
        keyExtractor={(result) => result._id}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() => {
                handlePress(item._id);
              }}
            >
              <Text style={styles.textbox}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  textbox: {
    fontSize: 16,
    marginRight: 20,
    marginBottom: 5,
    backgroundColor: colors.purewhite,
    borderRadius: 30,
    borderColor: colors.silverborder,
    borderWidth: 0.8,
    padding: 5,
  },
  container: {
    position: "absolute",
    top: 70,
    left: 20,
  },
});
export default BusList;
