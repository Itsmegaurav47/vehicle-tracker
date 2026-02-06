import React, { useState, useContext, useEffect, useRef } from "react";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import PBTapi from "../api/client";
import Popup from "../components/Popup";
import { useFocusEffect } from "@react-navigation/native";

import colors from "../config/colors";
import { Context as BusStopsContext } from "../context/BusStopsContext";
import RouteList from "../components/RouteList";
import { Context as BusContext } from "../context/BusContext";

const colorArray = ["navy", "blue", "red", "black", "purple"];

const SearchScreen = ({ navigation }) => {
  const [error, setError] = useState(null);
  const [sourceText, destinationText] = [
    "Your Location",
    "Choose a destination",
  ];
  const [yourLocation, setYourLocation] = useState(sourceText);
  const [yourDestination, setYourDestination] = useState(destinationText);
  const [busRouteState, setBusRoutes] = useState({
    showBusRoutes: false,
    busRoutes: null,
    selectedRoute: null,
  });
  const { state: {busStops} } = useContext(BusStopsContext);
  const { state: bus, getBusById, getBusByRouteId, removeBus } = useContext(
    BusContext
  );
  const [popupVisible, setPopup] = useState(false);

  const getBusStopId = (name) => {
    return busStops.find((elem) => {
      return elem.name == name;
    })._id;
  };
  const getBusStopCoord = (name) => {
    return busStops.find((elem) => {
      return elem.name == name;
    }).location;
  };
  const getBusStopByName = (name) => {
    return busStops.find((elem) => {
      return elem.name == name;
    });
  };

  //reading bus data at regular interval
  useEffect(() => {
    let subscriber;
    const startWatching = () => {
      subscriber = setInterval(() => {
        try {
          //console.log("fetching")
          busRouteState.busRoutes.busRoutes.forEach((route) =>
            getBusByRouteId(route._id)
          );
        } catch (err) {
          console.log(err);
          clearInterval(subscriber);
          removeBus();
        }
      }, 3000);
    };

    if (busRouteState.showBusRoutes) startWatching();
    else removeBus();

    return () => {
      //console.log(subscriber)
      if (subscriber) clearInterval(subscriber);
      removeBus();
    };
  }, [busRouteState]);

  const mapRef = useRef(null);
  const goToCurrentPosition = (
    { latitude, longitude },
    latitudeDelta,
    longitudeDelta
  ) => {
    mapRef.current.animateToRegion({
      latitude,
      longitude,
      latitudeDelta,
      longitudeDelta,
    });
  };

  useEffect(() => {
    const func = async () => {
      if (yourLocation != sourceText && yourDestination != destinationText) {
        const startStop = getBusStopId(yourLocation);
        const endStop = getBusStopId(yourDestination);
        try {
          const response = await PBTapi.post("/busroute/search", {
            startStop,
            endStop,
          });
          if (response.data.busRoutes.length == 0) setPopup(true);
          setBusRoutes({
            ...busRouteState,
            showBusRoutes: true,
            busRoutes: response.data,
          });
        } catch (err) {
          setError(err);
          setBusRoutes({ ...busRouteState, showBusRoutes: false });
        }
      }
    };
    if (busRouteState.selectedRoute == null) func();
    else {
      const startStop = getBusStopByName(yourLocation);
      const endStop = getBusStopByName(yourDestination);
      const route = {
        start: startStop,
        end: endStop,
        busRoutes: [busRouteState.selectedRoute],
      };
      setBusRoutes({
        selectedRoute: null,
        showBusRoutes: true,
        busRoutes: route,
      });
    }
    if (
      (yourLocation != sourceText && yourDestination != destinationText) ||
      busRouteState.selectedRoute != null
    ) {
      const source = getBusStopCoord(yourLocation),
        dest = getBusStopCoord(yourDestination);
      const center = {
        latitude: 0.5 * (source.latitude + dest.latitude),
        longitude: 0.5 * (source.longitude + dest.longitude),
      };
      goToCurrentPosition(
        center,
        1.8 * Math.abs(source.latitude - dest.latitude),
        1.3 * Math.abs(source.longitude - dest.longitude)
      );
    }
  }, [yourLocation, yourDestination]);
  return (
    <>
      <View style={styles.searchArea}>
        <Popup
          modalVisible={popupVisible}
          setModalVisible={setPopup}
          message={"No Routes Available between given points!!!"}
        />
        <View style={styles.iconArea}>
          <View style={styles.leftArea}>
            <TouchableOpacity onPress={() => navigation.navigate("Welcome")}>
              <MaterialIcons name="arrow-back" size={30} color="black" />
            </TouchableOpacity>
          </View>
          <View style={styles.rightArea}>
            <View style={styles.leftIcons}>
              <MaterialCommunityIcons
                name="location-enter"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.leftIcons}>
              <MaterialCommunityIcons
                name="dots-vertical"
                size={20}
                color="black"
              />
            </View>
            <View style={styles.leftIcons}>
              <MaterialCommunityIcons
                name="location-exit"
                size={20}
                color={colors.red}
              />
            </View>
          </View>
        </View>
        <View style={styles.textArea}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("SearchList", { onSubmit: setYourLocation });
            }}
          >
            <Text style={styles.text} value={yourLocation}>
              {yourLocation}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("SearchList", {
                onSubmit: setYourDestination,
              });
            }}
          >
            <Text style={styles.text} value={yourDestination}>
              {yourDestination}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.swapArea}>
          <TouchableOpacity
            onPress={() => {
              if (yourLocation == sourceText)
                setYourDestination(destinationText);
              else setYourDestination(yourLocation);
              if (yourDestination == destinationText)
                setYourLocation(sourceText);
              else setYourLocation(yourDestination);
            }}
          >
            <MaterialIcons name="swap-vert" size={30} color="black" />
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={{
          top: 60,
          height: 1,
          backgroundColor: "#CED0CE",
        }}
      />
      <View style={{ flex: 1, top: 60 }}>
        {yourLocation != sourceText && yourDestination != destinationText ? (
          <MapView
            ref={mapRef}
            initialRegion={{
              latitude:
                0.5 *
                (getBusStopCoord(yourLocation).latitude +
                  getBusStopCoord(yourDestination).latitude),
              longitude:
                0.5 *
                (getBusStopCoord(yourLocation).longitude +
                  getBusStopCoord(yourDestination).longitude),
              latitudeDelta:
                1.8 *
                Math.abs(
                  getBusStopCoord(yourLocation).latitude -
                    getBusStopCoord(yourDestination).latitude
                ),
              longitudeDelta:
                1.3 *
                Math.abs(
                  getBusStopCoord(yourLocation).longitude -
                    getBusStopCoord(yourDestination).longitude
                ),
            }}
            style={styles.mapStyle}
            showsUserLocation={false}
            showsMyLocationButton={false}
            showsCompass={true}
          >
            {busRouteState.showBusRoutes
              ? [
                  <Marker
                    coordinate={busRouteState.busRoutes.start.location}
                    title={"Start"}
                    description={busRouteState.busRoutes.start.name}
                    key="1"
                  />,
                  <Marker
                    coordinate={busRouteState.busRoutes.end.location}
                    title={"End"}
                    description={busRouteState.busRoutes.end.name}
                    key="2"
                  />,
                  ...bus.map((item) => {
                    return (
                      <Marker
                        coordinate={item.location}
                        title={item.busNumber}
                        key={item._id}
                        image={require("../assets/bus.png")}
                      ></Marker>
                    );
                  }),
                  ...busRouteState.busRoutes.busRoutes.map((elem, index) => (
                    <Polyline
                      lineCap="round"
                      coordinates={elem.coordinates}
                      strokeWidth={5}
                      strokeColor={colorArray[index % colorArray.length]}
                      key={elem._id}
                      tappable
                    />
                  )),
                ]
              : null}
          </MapView>
        ) : (
          [
            <Text style={{ ...styles.text, fontWeight: "bold" }} key="1">
              List Of Routes Available
            </Text>,
            <RouteList
              onSubmit={(route) => {
                if (busStops != []) {
                  let start, end;
                  start = end = busStops[0];
                  const startPoint = {
                    latitude: route.coordinates[0].latitude,
                    longitude: route.coordinates[0].longitude,
                  };
                  const endPoint = {
                    latitude:
                      route.coordinates[route.coordinates.length - 1].latitude,
                    longitude:
                      route.coordinates[route.coordinates.length - 1].longitude,
                  };
                  let dist1 = distance(startPoint, start.location);
                  let dist2 = distance(endPoint, end.location);
                  let temp;
                  for (let i = 1; i < busStops.length; i++) {
                    if (
                      (temp = distance(startPoint, busStops[i].location)) <
                      dist1
                    ) {
                      (start = busStops[i]), (dist1 = temp);
                    }
                    if (
                      (temp = distance(endPoint, busStops[i].location)) < dist2
                    ) {
                      end = busStops[i];
                      dist2 = temp;
                    }
                  }
                  setYourLocation(start.name);
                  setYourDestination(end.name);
                  setBusRoutes({ ...busRouteState, selectedRoute: route });
                }
              }}
              key="2"
            />,
          ]
        )}
      </View>
    </>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  background: {
    justifyContent: "center",
    alignItems: "center",
    flex: 0.3,
    top: 40,
  },
  mapStyle: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  text: {
    borderWidth: 2,
    fontSize: 17,
    padding: 8,
    borderRadius: 10,
    borderColor: "#ddd",
    margin: 5,
  },
  opacity: 0.2,
  textArea: {
    width: "62%",
    height: "100%",
    // backgroundColor: "#aaa",
    justifyContent: "center",
  },

  searchArea: {
    flex: 0.2,
    flexDirection: "row",
    top: 50,
    // backgroundColor: "#ccc",
  },

  iconArea: {
    width: "23%",
    height: "100%",
    // backgroundColor: "red",
    flexDirection: "row",
  },

  leftArea: {
    // backgroundColor: "white",
    flex: 1,
    alignItems: "center",
    top: 22,
  },
  rightArea: {
    // backgroundColor: "yellow",
    justifyContent: "center",
  },

  swapArea: {
    width: "15%",
    height: "100%",
    // backgroundColor: "green",
    alignItems: "center",
    justifyContent: "center",
  },
  leftIcons: {
    marginRight: 7,
    marginBottom: 4.5,
    marginTop: 4.5,
    // backgroundColor: "white",
  },
});

const deg2rad = (deg) => (deg * Math.PI) / 180;
const distance = (latlon1, latlon2) => {
  var R = 6371000; // Radius of the earth in m
  var dLat = deg2rad(latlon2.latitude - latlon1.latitude); // deg2rad below
  var dLon = deg2rad(latlon2.longitude - latlon1.longitude);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(latlon1.latitude)) *
      Math.cos(deg2rad(latlon2.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c; // Distance in m
  return d;
};

const getZoom = (latitudeDelta, longitudeDelta) => {
  const zoom1 = Math.round(Math.log(360 / longitudeDelta) / Math.LN2);
  const zoom2 = Math.round(Math.log(360 / latitudeDelta) / Math.LN2);
  return zoom1 < zoom2 ? zoom1 : zoom2;
};
