import React, { useRef, useState, useEffect, useContext } from "react";
import {
  StyleSheet,
  Dimensions,
  View,
  TouchableOpacity,
  FlatList,
  Text,
} from "react-native";
import { ListItem } from "react-native-elements";
import MapView, { Polyline, Marker } from "react-native-maps";
import { FontAwesome5 } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";

import { Context as UserContext } from "../context/AuthContext";

import routesApi from "../api/busRoute";

const RouteSelectionScreen = ({ navigation }) => {

  const animateToRegion = (route) => {
    mapRef.current.animateToRegion({
      latitude:
        0.5 *
        (route.coordinates[0].latitude +
          route.coordinates[route.coordinates.length - 1].latitude),
      longitude:
        0.5 *
        (route.coordinates[0].longitude +
          route.coordinates[route.coordinates.length - 1].longitude),
      latitudeDelta:
        1.5 *
        Math.abs(
          route.coordinates[0].latitude -
            route.coordinates[route.coordinates.length - 1].latitude
        ),
      longitudeDelta:
        2 *
        Math.abs(
          route.coordinates[0].longitude -
            route.coordinates[route.coordinates.length - 1].longitude
        ),
    });
  };

  const mapRef = useRef(null);
  const [routesShown, setRoutesShown] = useState(false);
  const [mapRoutesShown, setMapRoutesShown] = useState(false);
  const [busRoutes, setBusRoutes] = useState([]);
  useEffect(() => {
    if (busRoute) {
      setMapRoutesShown(true);
      animateToRegion(busRoute);
    }
    loadRoutes();
  }, []);

  useEffect(() => {}, [busRoutes]);

  const {
    state: {
      user: {
        trackingParams: { busRoute, busStop, time },
      },
    },
    setTrackingBusRoute: setBusRoute,setTrackingBusStop:setBusStop,
  } = useContext(UserContext);
  const loadRoutes = async () => {
    console.log("Getting routes");
    const response = await routesApi.getBusRoutes();
    setBusRoutes(response.data);
    console.log("Got routes");
  };


  const toggleRoutesList = () => {
    setRoutesShown(!routesShown);
  };

  const printlog = (item) => {
      setBusRoute(item);
      if (!item.busStops.filter((elem) => elem.stop).includes(busStop))
       { setBusStop(null);
      }
      toggleRoutesList();
      setMapRoutesShown(true);
      animateToRegion(item);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.mapStyle}
        showsUserLocation={true}
        showsCompass={true}
        initialRegion={{
          latitude: 27.695,
          longitude: 85.3149,
          latitudeDelta: 0.00922,
          longitudeDelta: 0.00421,
        }}
      >
        {busRoute && mapRoutesShown ? (
          <Polyline coordinates={busRoute.coordinates}></Polyline>
        ) : (
          <></>
        )}
      </MapView>
      <TouchableOpacity
        style={styles.text}
        onPress={() => {toggleRoutesList();
        }}
      >
        <View style={{ margin: 10 }}>
          <FontAwesome5 name="route" size={24} color="black" />
        </View>
        <Text> Select your route.</Text>
        <View>
          <Entypo name="chevron-right" size={24} color="black" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.forward}
        onPress={() => {
         navigation.navigate("Settings", { busRoute });
        }}
      >
        <MaterialIcons name="arrow-forward" size={34} color="black" />
      </TouchableOpacity>
      {routesShown ? (
        <View style={styles.busRoutesContainer}>
          <FlatList
            data={busRoutes}
            style={styles.busRoutes}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  printlog(item);
                }}
              >
                <ListItem
                  title={`${item.name}`}
                  leftIcon={{ name: "directions-transit" }}
                />
              </TouchableOpacity>
            )}
          />
        </View>
      ) : (
        <></>
      )}
    </View>
  );
};

export default RouteSelectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  mapStyle: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
  text: {
    backgroundColor: "white",
    // margin: 10,
    height: 50,
    width: "80%",
    elevation: 6,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 25,
    flexDirection: "row",
  },
  forward: {
    width: 80,
    height: 80,
    position: "absolute",
    backgroundColor: "white",
    right: 10,
    bottom: 10,
    borderRadius: 50,
    marginBottom: 25,
    elevation: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  busRoutesContainer: {
    backgroundColor: "white",
    elevation: 6,
    borderRadius: 25,
    alignItems: "center",
    width: "80%",
    top: 100,
    position: "absolute",
  },
  busRoutes: {
    backgroundColor: "white",
    borderRadius: 25,
    width: "90%",
    height: "100%",
  },
});
