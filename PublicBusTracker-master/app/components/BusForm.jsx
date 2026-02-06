import React from "react";
import { StyleSheet, View } from "react-native";
import { Formik } from "formik";
import { Input, Button } from "react-native-elements";
import { useNavigation } from "@react-navigation/native";

export default () => {
  const navigation = useNavigation();
  return (
    <Formik
      initialValues={{
        owner: "",
        busNo: "",
        serviceProvider: "",
        contact: "",
        email: "",
      }}
      onSubmit={(values, actions) => {
        actions.resetForm();
        console.log(values);
        navigation.goBack();
      }}
    >
      {({ values, handleChange, handleSubmit }) => (
        <View>
          <Input
            label="Bus Owner"
            placeholder="Bus Owner Name"
            value={values.owner}
            onChangeText={handleChange("owner")}
          />
          <Input
            label="Bus Number"
            placeholder="Bus Number Here eg(Ba 1 Kha 1233)"
            value={values.busNo}
            onChangeText={handleChange("busNo")}
          />
          <Input
            label="Service Provider"
            placeholder="Enter Service Provider Here"
            value={values.serviceProvider}
            onChangeText={handleChange("serviceProvider")}
          />
          <Input
            label="Email address"
            placeholder="Enter email address"
            value={values.email}
            onChangeText={handleChange("email")}
          />
          <Input
            label="Contact No."
            placeholder="Enter contact number"
            value={values.contact}
            onChangeText={handleChange("contact")}
          />
          <Button onPress={handleSubmit} raised type="outline" title="Submit" />
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({});
