import React, { useEffect, useState, useRef, useContext } from "react";
import MapView, { Marker } from "react-native-maps";
import { Dimensions, View, StyleSheet, Text, Image } from "react-native";
import colors from "../config/colors";
import { FontAwesome5 } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useFocusEffect } from "@react-navigation/native";
import BackgroundTimer from "react-native-background-timer";

import FloatingIcon from "../components/FloatingIcons";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Context as BusContext } from "../context/BusContext";
import BusList from "../components/BusList";
import PBTapi from "../api/client";

import { Context as BusStopsContext } from "../context/BusStopsContext";
import { Context as BusRoutesContext } from "../context/BusRoutesContext";
import { Context as AuthContext } from "../context/AuthContext";

import * as Location from "expo-location";

const HomeScreen = ({ navigation }) => {
  const { getBusStops } = useContext(BusStopsContext);
  const { getBusRoutes } = useContext(BusRoutesContext);
  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    getBusStops();
    getBusRoutes();
    return () => {};
  }, []);

  const [location, setLocation] = useState({});
  const [serviceProviders, setServiceProviders] = useState(null);
  const updateLocation = () => {
    PBTapi.patch(`/bus/updatelocation`, location);
  };

  useEffect(() => {
    const getSP = async () => {
      try{const response = await PBTapi.get("/serviceprovider");
      setServiceProviders(response.data);}
      catch(error){
        console.log("Error getting service provider",error);
    }
    };
    getSP();
  }, []);
  const { state: bus, getBusBySPId, removeBus } = useContext(BusContext);
  const [spid, setSpid] = useState("");

  //reading bus data at regular interval
  useFocusEffect(React.useCallback(() => {
    let subscriber;
    const startWatching = () => {
      getBusBySPId(spid);
      subscriber=setInterval(() => {
        getBusBySPId(spid);
      }, 3000);
    };

    if (spid !== "") startWatching();

    return ()=>{
      if(subscriber) clearInterval(subscriber);
    }
  }, [spid]));

  //sending bus location data at regular interval
  useEffect(() => {
    /* let subscriber;
    const startWatching = () => {
      subscriber = setInterval(() => {
        updateLocation();
      }, 3000);
    };
    if (subscriber != null) {
      clearInterval(subscriber);
      subscriber = null;
    }

    if (sendLocation) startWatching();

    return () => {
      if (subscriber) BackgroundTimer.clearInterval(subscriber);
    }; */
    if(user && user.role==="BusUser" && user.active) updateLocation();
  }, [user,location]);

  const mapRef = useRef(null);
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
          {bus ? bus.map((item) => (
            <Marker
              coordinate={item.location}
              title={item.busNumber}
              key={item._id}
              image={require("../assets/bus.png")}
            ></Marker>
          )):null}
        </MapView>
        <View style={styles.overlayIcon}>
          <TouchableOpacity onPress={() => goToCurrentPosition(location)}>
            <FloatingIcon
              name="my-location"
              size={65}
              iconColor={colors.primary}
              backgroundColor={colors.purewhite}
            ></FloatingIcon>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Search");
            }}
          >
            <FloatingIcon
              name={"directions"}
              size={65}
              iconColor={colors.purewhite}
              backgroundColor={colors.primary}
            ></FloatingIcon>
          </TouchableOpacity>
          {/* <TouchableOpacity
          style={styles.menuIcon}
          onPress={navigation.openDrawer}
        >
          <FontAwesome5 name="bars" size={28} color="black"></FontAwesome5>
        </TouchableOpacity> */}
        </View>
        {/* <View style={styles.menuIcon}>
          <TouchableOpacity onPress={navigation.openDrawer}>
            <FontAwesome5 name="bars" size={28} color="black" c></FontAwesome5>
          </TouchableOpacity>
        </View> */}
      </View>
      <BusList
        data={serviceProviders}
        handlePress={(id) => {
          setSpid(id);
          getBusBySPId(id);
        }}
      />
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
  overlayIcon: {
    position: "absolute",
    right: 10,
    bottom: 20,
  },
  iconArea: {},
  menuIcon: {
    position: "absolute",
    left: 13,
    top: Constants.statusBarHeight,
  },
});

export default HomeScreen;
