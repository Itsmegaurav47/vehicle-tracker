import React, { useState, useContext, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, SafeAreaView } from "react-native";
import { SearchBar, ListItem } from "react-native-elements";
import { TouchableOpacity } from "react-native";
import { Context as BusStopContext } from "../context/BusStopsContext";
import { Context as BusRoutesContext } from "../context/BusRoutesContext";
import { Context as BusContext } from "../context/BusContext";
import { Context as UserContext } from "../context/AuthContext";
import PBTapi from "../api/client";

export default ({ navigation, route }) => {
  const {
    state: {
      user: {
        trackingParams: { deviceToken },
      },
    },
    startTracking,
  } = useContext(UserContext);

  const { getBusById } = useContext(BusContext);

  const { state: BusRoutes } = useContext(BusRoutesContext);

  const BusStops = route.params.BusStops;

  const [state, setState] = useState({
    value: "",
    data: BusStops,
    error: null,
  });
  const searchFilterFunction = (text) => {
    if (BusStops != []) {
      const newData = BusStops.filter((item) => {
        const itemData = `${item.name.toUpperCase()}`;
        const textData = text.toUpperCase();

        return itemData.indexOf(textData) > -1;
      });
      setState({ ...state, value: text, data: newData });
    }
  };

  const renderSeparator = () => {
    return (
      <View
        style={{
          height: 1,
          width: "86%",
          backgroundColor: "#CED0CE",
          marginLeft: "14%",
        }}
      />
    );
  };

  return (
    <SafeAreaView
      style={{ flex: 1, marginTop: 30 }}
      forceInset={{ top: "always" }}
    >
      <View>
        <SearchBar
          placeholder="Select your Bus Stop"
          lightTheme
          round
          onChangeText={(text) => {
            searchFilterFunction(text);
          }}
          value={state.value}
          autoCorrect={false}
        />
        <FlatList
          data={state.data}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                startTracking(route.params.bus, item._id, deviceToken);
                (async () => {
                  const busById = await getBusById(route.params.bus);
                  route.params.setBusRoute(
                    BusRoutes.find((elem) => elem.id === busById.busRoute.id)
                  );
                })();
                navigation.navigate("TrackBus");
              }}
            >
              <ListItem>
                <ListItem.Chevron name="location-on" color="black" />
                <ListItem.Content>
                  <ListItem.Title>{`${item.name}`}</ListItem.Title>
                </ListItem.Content>
                <ListItem.Chevron color="black" />
              </ListItem>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item._id}
          ItemSeparatorComponent={renderSeparator}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

// import React, { useRef, useState, useEffect, useContext } from "react";
// import {
//   StyleSheet,
//   Dimensions,
//   View,
//   TouchableOpacity,
//   FlatList,
//   Text,
// } from "react-native";
// import { ListItem } from "react-native-elements";
// import MapView, { Polyline, Marker } from "react-native-maps";
// import { FontAwesome5 } from "@expo/vector-icons";
// import { Entypo } from "@expo/vector-icons";
// import { MaterialIcons } from "@expo/vector-icons";

// import { Context as UserContext } from "../context/AuthContext";

// import routesApi from "../api/busRoute";

// const BusStopSelectionScreen = ({ navigation }) => {
//   const mapRef = useRef(null);
//   const [busStopsShown, setBusStopsShown] = useState(false);
//   const [busStopShown, setBusStopShown] = useState(false);
//   const [busStops, setBusStops] = useState([]);

//   const animateToRegion = (route) => {
//     mapRef.current.animateToRegion({
//       latitude:
//         0.5 *
//         (route.coordinates[0].latitude +
//           route.coordinates[route.coordinates.length - 1].latitude),
//       longitude:
//         0.5 *
//         (route.coordinates[0].longitude +
//           route.coordinates[route.coordinates.length - 1].longitude),
//       latitudeDelta:
//         1.5 *
//         Math.abs(
//           route.coordinates[0].latitude -
//             route.coordinates[route.coordinates.length - 1].latitude
//         ),
//       longitudeDelta:
//         2 *
//         Math.abs(
//           route.coordinates[0].longitude -
//             route.coordinates[route.coordinates.length - 1].longitude
//         ),
//     });
//   };

//   useEffect(() => {}, [ busStops]);

//   const {
//     state: {
//       user: {
//         trackingParams: { busRoute, busStop, time },
//       },
//     },
//     setTrackingBusStop: setBusStop,
//     syncTrackingDetails,
//   } = useContext(UserContext);

//   const loadBusStops = (route) => {
//     console.log("Getting bus stops");
//     if (route) setBusStops(route.busStops);
//     console.log("Got bus stops");
//   };

//   useEffect(() => {
//     if (busStop) {
//       setBusStopShown(true);
//       loadBusStops(busRoute);
//     }
//   }, []);

//   const toggleRoutesList = () => {
//     setRoutesShown(!routesShown);
//   };

//   const toggleBusStopList = () => {
//     setBusStopsShown(!busStopsShown);
//   };

//   const printlog = (item) => {
//       setBusStop(item);
//       console.log(item);
//       setBusStopShown(true);
//       syncTrackingDetails({
//         busRoute: busRoute._id,
//         busStop: item.stop._id,
//         time: null,
//       });
//       toggleBusStopList();
//   };

//   return (
//     <View style={styles.container}>
//       <MapView
//         ref={mapRef}
//         style={styles.mapStyle}
//         showsUserLocation={true}
//         showsCompass={true}
//         initialRegion={{
//           latitude: 27.695,
//           longitude: 85.3149,
//           latitudeDelta: 0.00922,
//           longitudeDelta: 0.00421,
//         }}
//       >
//         {busRoute ? (
//           <Polyline coordinates={busRoute.coordinates}></Polyline>
//         ) : (
//           <></>
//         )}
//         {busStopShown && busStop && busStop.location ? (
//           <Marker
//             coordinate={busStop.location}
//             title={busStop.name}
//             image={require("../assets/bus.png")}
//           ></Marker>
//         ) : (
//           <></>
//         )}
//       </MapView>
//       <TouchableOpacity
//         style={styles.text}
//         onPress={() => { toggleBusStopList();
//         }}
//       >
//         <View style={{ margin: 10 }}>
//           <FontAwesome5 name="route" size={24} color="black" />
//         </View>
//          <Text> Select your bus stop.</Text>
//         <View>
//           <Entypo name="chevron-right" size={24} color="black" />
//         </View>
//       </TouchableOpacity>
//       <TouchableOpacity
//         style={styles.forward}
//         onPress={() => {
//           navigation.navigate("Settings", { busRoute });
//         }}
//       >
//         <MaterialIcons name="arrow-forward" size={34} color="black" />
//       </TouchableOpacity>
//       {busStopsShown ? (
//         <View style={styles.busRoutesContainer}>
//           <FlatList
//             data={busStops}
//             style={styles.busRoutes}
//             keyExtractor={(item) => `${item.rank}`}
//             renderItem={({ item }) => (
//               <TouchableOpacity
//                 onPress={() => {
//                   printlog(item);
//                 }}
//               >
//                 <ListItem
//                   title={`${item.stop.name}`}
//                   leftIcon={{ name: "directions-transit" }}
//                 />
//               </TouchableOpacity>
//             )}
//           />
//         </View>
//       ) : (
//         <></>
//       )}
//     </View>
//   );
// };

// export default BusStopSelectionScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   mapStyle: {
//     width: Dimensions.get("window").width,
//     height: Dimensions.get("window").height,
//   },
//   text: {
//     backgroundColor: "white",
//     // margin: 10,
//     height: 50,
//     width: "80%",
//     elevation: 6,
//     borderRadius: 25,
//     justifyContent: "center",
//     alignItems: "center",
//     position: "absolute",
//     top: 25,
//     flexDirection: "row",
//   },
//   forward: {
//     width: 80,
//     height: 80,
//     position: "absolute",
//     backgroundColor: "white",
//     right: 10,
//     bottom: 10,
//     borderRadius: 50,
//     marginBottom: 25,
//     elevation: 6,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   busRoutesContainer: {
//     backgroundColor: "white",
//     elevation: 6,
//     borderRadius: 25,
//     alignItems: "center",
//     width: "80%",
//     top: 100,
//     position: "absolute",
//   },
//   busRoutes: {
//     backgroundColor: "white",
//     borderRadius: 25,
//     width: "90%",
//     height: "100%",
//   },
// });
