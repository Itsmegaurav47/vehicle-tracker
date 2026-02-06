import React, { useContext } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { ListItem } from "react-native-elements";
import { Context as BusRoutesContext } from "../context/BusRoutesContext";

import colors from "../config/colors";

const RouteList = ({ onSubmit }) => {
  const { state: BusRoutes, getBusRoutes } = useContext(BusRoutesContext);
  if (BusRoutes == []) getBusRoutes();

  const renderSeparator = () => {
    return (
      <View
        style={{
          height: 1,
          width: "86%",
          backgroundColor: colors.routelistbg,
          marginLeft: "14%",
        }}
      />
    );
  };

  return (
    <FlatList
      data={BusRoutes}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => {
            onSubmit(item);
          }}
        >
          <ListItem>
            <ListItem.Chevron name="directions-transit" color="black"></ListItem.Chevron>
            <ListItem.Content>
            <ListItem.Title>{`${item.name}`}</ListItem.Title>
            </ListItem.Content>
            
          </ListItem>
        </TouchableOpacity>
      )}
      keyExtractor={(item) => item._id}
      ItemSeparatorComponent={renderSeparator}
    />
  );
};

export default RouteList;
