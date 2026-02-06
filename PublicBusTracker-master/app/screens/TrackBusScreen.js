import React, { useEffect, useState, useRef, useContext } from "react";
import MapView, {
  Marker,
  Polyline,
  Callout,
  CalloutSubview,
} from "react-native-maps";
import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  Image,
  TouchableHighlight,
} from "react-native";
import colors from "../config/colors";
import { FontAwesome5 } from "@expo/vector-icons";
import DropDownPicker from "react-native-dropdown-picker";
import Constants from "expo-constants";
import FloatingIcon from "../components/FloatingIcons";
import { TouchableOpacity } from "react-native-gesture-handler";

import { Context as UserContext } from "../context/AuthContext";
import { Context as BusRoutesContext } from "../context/BusRoutesContext";
import { Context as BusContext } from "../context/BusContext";
import { Context as BusStopContext } from "../context/BusStopsContext";

import * as Location from "expo-location";

function distance(loc1, loc2) {
  const lat1 = loc1.latitude,
    lon1 = loc1.longitude,
    lat2 = loc2.latitude,
    lon2 = loc2.longitude;
  if (lat1 == lat2 && lon1 == lon2) {
    return 0;
  } else {
    var radlat1 = (Math.PI * lat1) / 180;
    var radlat2 = (Math.PI * lat2) / 180;
    var theta = lon1 - lon2;
    var radtheta = (Math.PI * theta) / 180;
    var dist =
      Math.sin(radlat1) * Math.sin(radlat2) +
      Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);
    if (dist > 1) {
      dist = 1;
    }
    dist = Math.acos(dist);
    dist = (dist * 180) / Math.PI;
    dist = dist * 60 * 1.1515 * 1.609344;
    return dist;
  }
}

const TrackBusScreen = ({ navigation }) => {
  const [location, setLocation] = useState({});
  const [busRoute, setBusRoute] = useState("all");

  const {
    state: bus,
    getBusById,
    getBusByRouteId,
    getAllBus,
    removeBus,
  } = useContext(BusContext);

  const {
    state: { busStopsForBusRoute },
    getBusStopsByBusRoute,
  } = useContext(BusStopContext);

  const { state: BusRoutes, getBusRoutes } = useContext(BusRoutesContext);
  if (BusRoutes == []) getBusRoutes();

  const {
    state: {
      user: {
        trackingParams: {
          active: trackingActive,
          bus: trackingBus,
          busStop: trackingBusStop,
        },
      },
    },
    startTracking,
    checkForTrackedBus,
    stopTracking,
  } = useContext(UserContext);

  const mapRef = useRef(null);
  const goToPosition = (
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

  const goToCurrentPosition = ({ latitude, longitude }) => {
    mapRef.current.animateCamera({
      center: {
        latitude: latitude,
        longitude: longitude,
      },
      //pitch: 0, //for 3d?
      //heading: 0, //for direction

      // Only on iOS MapKit, in meters. The property is ignored by Google Maps.
      altitude: 1,

      // Only when using Google Maps.
      //zoom: 17,
    });
  };

  const getLocation = async () => {
    const { granted } = await Location.requestPermissionsAsync();
    if (!granted) alert("You need to enable permission.");
    const {
      coords: { latitude, longitude },
    } = await Location.getCurrentPositionAsync();
    setLocation({ latitude, longitude });
  };

  useEffect(() => {
    getLocation();
    const interval = setInterval(() => {
      getLocation();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  //reading bus data at regular interval
  useEffect(() => {
    let subscriber, subscriber2;
    const startWatching = () => {
      subscriber = setInterval(() => {
        try {
          //console.log("fetching")
          if(trackingActive) getBusById(trackingBus)
          else if (busRoute === "all") getAllBus();
          else getBusByRouteId(busRoute._id);
        } catch (err) {
          console.log(err);
          clearInterval(subscriber);
          removeBus();
        }
      }, trackingActive?500:3000);
    };
    const checkTrackedBus = () => {
      subscriber2 = setInterval(() => {
        try {
          checkForTrackedBus();
        } catch (err) {
          console.log(err);
          clearInterval(subscriber2);
        }
      }, 10000);
    };
    startWatching();
    if (trackingActive) checkTrackedBus();
    else clearInterval(subscriber2);

    return () => {
      //console.log(subscriber)
      if (subscriber) clearInterval(subscriber);
      if (subscriber2) clearInterval(subscriber2);
      removeBus();
    };
  }, [busRoute, trackingActive]);
  return (
    <>
      <View style={styles.container}>
        <MapView
          ref={mapRef}
          style={styles.mapStyle}
          showsUserLocation={true}
          showsMyLocationButton={false}
          showsCompass={true}
          initialRegion={{
            latitude: 27.695,
            longitude: 85.3149,
            latitudeDelta: 0.00922,
            longitudeDelta: 0.00421,
          }}
        >
          {bus
            .filter((elem) => {
              if (!trackingActive) return true;
              else return elem.id === trackingBus;
            })
            .map((item) => {
              return (
                <Marker
                  coordinate={item.location}
                  key={item._id}
                  image={require("../assets/bus.png")}
                >
                  <Callout
                    onPress={
                      trackingActive
                        ? () => {}
                        : async () => {
                            const id =
                              busRoute == "all"
                                ? item.busRoute.id
                                : item.busRoute;
                            const temp=await getBusStopsByBusRoute(id);
                            navigation.navigate("BusStopSelection", {
                              bus: item.id,
                              setBusRoute: setBusRoute,
                              BusStops:temp?temp:[]
                            });
                          }
                    }
                  >
                    <View style={{ margin: 10 }}>
                      <Text>{`${item.busOwner}`}</Text>
                      <Text>{`${item.busNumber}`}</Text>
                      {!trackingActive && (
                        <TouchableHighlight style={[styles.openButton]}>
                          <Text>Track this Bus</Text>
                        </TouchableHighlight>
                      )}
                    </View>
                  </Callout>
                </Marker>
              );
            })}
          {(() => {
            if (busStopsForBusRoute.length == 0) return;
            const bStop = busStopsForBusRoute.find(
              (elem) => elem._id === trackingBusStop
            );
            if (bStop == undefined) return;
            return (
              trackingActive && (
                <Marker coordinate={bStop.location} title={bStop.name}></Marker>
              )
            );
          })()}
          {busRoute !== "all" && (
            <Polyline
              lineCap="round"
              coordinates={busRoute.coordinates}
              strokeWidth={5}
              strokeColor="blue"
              tappable
            />
          )}
        </MapView>
        {!trackingActive && (
          <View style={styles.dropDown}>
            <DropDownPicker
              items={[
                { label: "All Routes", value: "all" },
                ...BusRoutes.map((elem) => {
                  return { label: elem.name, value: elem };
                }),
              ]}
              defaultValue={"all"}
              containerStyle={{ height: 40 }}
              style={{ backgroundColor: "#fafafa" }}
              itemStyle={{
                justifyContent: "flex-start",
              }}
              dropDownStyle={{ backgroundColor: "#fafafa" }}
              onChangeItem={(item) => {
                if (item.value !== "all") {
                  const source = item.value.coordinates[0];
                  const dest =
                    item.value.coordinates[item.value.coordinates.length - 1];
                  const center = {
                    latitude: 0.5 * (source.latitude + dest.latitude),
                    longitude: 0.5 * (source.longitude + dest.longitude),
                  };
                  goToPosition(
                    center,
                    1.8 * Math.abs(source.latitude - dest.latitude),
                    1.3 * Math.abs(source.longitude - dest.longitude)
                  );
                } else goToCurrentPosition(location);
                setBusRoute(item.value);
              }}
            />
          </View>
        )}
        <View style={styles.overlayIcon}>
          <TouchableOpacity onPress={() => goToCurrentPosition(location)}>
            <FloatingIcon
              name="my-location"
              size={65}
              iconColor={colors.primary}
              backgroundColor={colors.purewhite}
            ></FloatingIcon>
          </TouchableOpacity>
        </View>
        {trackingActive && (
          <View style={styles.overlayStopButton}>
            <TouchableOpacity
              onPress={() => {
                stopTracking();
                setBusRoute("all");
              }}
            >
              <FloatingIcon
                name="close"
                size={65}
                iconColor={colors.primary}
                backgroundColor={colors.purewhite}
              ></FloatingIcon>
            </TouchableOpacity>
            <Text style={{ fontSize: 14, fontWeight: "bold" }}>
              Stop Tracking
            </Text>
          </View>
        )}
        {(() => {
          if (bus.length == 0 || busStopsForBusRoute.length == 0) return;
          const bus1 = bus.find((elem) => elem.id === trackingBus);
          const bStop = busStopsForBusRoute.find(
            (elem) => elem._id === trackingBusStop
          );
          if (bus1 == undefined || bStop == undefined) return;
          const dist = distance(bus1.location, bStop.location);
          return (
            trackingActive && (
              <View style={styles.etacontainer}>
                <Text>{`Estimated Dist:${dist.toFixed(1).toString()} km`}</Text>
                <Text>{`ETA: ${(dist * 3.33).toFixed(1).toString()} min`}</Text>
              </View>
            )
          );
        })()}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  mapStyle: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height - 200,
  },
  dropDown: {
    position: "absolute",
    left: 10,
    top: 40,
    width: 200,
  },
  overlayIcon: {
    position: "absolute",
    right: 10,
    bottom: 20,
  },
  overlayStopButton: {
    position: "absolute",
    alignSelf: "center",
    bottom: 20,
  },
  iconArea: {},
  menuIcon: {
    position: "absolute",
    left: 13,
    top: Constants.statusBarHeight,
  },
  openButton: {
    backgroundColor: "#2196F3",
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  calloutButton: {
    width: "auto",
    backgroundColor: "rgba(255,255,255,0.7)",
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 10,
    marginVertical: 10,
  },
  etacontainer: {
    position: "absolute",
    top: 70,
    left: 160,
    fontSize: 16,
    backgroundColor: colors.purewhite,
    borderRadius: 30,
    borderColor: colors.silverborder,
    borderWidth: 0.8,
    padding: 10,
  },
});

export default TrackBusScreen;
