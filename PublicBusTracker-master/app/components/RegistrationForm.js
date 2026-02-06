import React, { useState } from "react";
import { StyleSheet ,View,Text} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import UserRegistrationForm from "./UserRegistrationForm";
import BusRegistrationForm from "./BusRegistrationForm";

export default () => {
  const [state, setState] = useState(true);
  return (
    <>
      {state ? (
        <UserRegistrationForm/>
      ) : (
        <BusRegistrationForm/>
      )}
      <View>
      <TouchableOpacity onPress={()=>setState(!state)}>
        <Text style={styles.text}>{`Register as a ${state?"Bus Driver":"User"}`}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
    text:{
        fontSize:16,
        alignSelf:"center",
        marginBottom:15,
        color:"blue"
    }
});
