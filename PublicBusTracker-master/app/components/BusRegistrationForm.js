import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigation } from "@react-navigation/native";

import Screen from "./FormComponents/Screen";
import TextInputLayout from "./FormComponents/TextInputLayout";
import ButtonforForm from "./FormComponents/ButtonforForm";
import ErrorMessage from "./FormComponents/ErrorMessage";
import ImagePickerComponent from "./FormComponents/ImagePickerComponent";
import DropDownMenu from "./FormComponents/DropDownMenu";
import UploadModal from "./FormComponents/UploadModal";
import useLocation from "./FormComponents/useLocation";

import routesApi from "../api/busRoute";
import busApi from "../api/busRegister";
import serviceproviderApi from "../api/serviceprovider";
import Done from "./FormComponents/Done";

const validationSchemac = Yup.object().shape({
  fullname: Yup.string().required().min(5).label("Fullname"),
  email: Yup.string().required().email().label("Email"),
  phone: Yup.string().required().min(5).label("phone"),
  password: Yup.string().required().min(0).label("Password"),
  busno: Yup.string().required().min(5).label("Busno"),
  route: Yup.object().required().nullable().label("Route"),
  serviceprovider: Yup.object().required().nullable().label("ServiceProvider"),
  images: Yup.array().min(1, "select a image"),
});

export default function RegistrationForm() {
  const [ondone, setOndone] = useState(true);
  const [donevisible, setDoneVisible] = useState(false);
  const Location = useLocation();
  const navigation = useNavigation();
  const [uploadVisible, setuploadVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const [routesNames, setRoutesNames] = useState([]);
  const [serviceproviderName, setserviceproviderName] = useState([]);
  const [error1, setError1] = useState(false);
  const [error2, setError2] = useState(false);
  useEffect(() => {
    loadRoutes();
  }, []);
  useEffect(() => {
    getserviceproviderName();
  }, []);

  const BusSubmit = async (buses, { resetForm }) => {
    setProgress(0);
    setuploadVisible(true);
    const result = await busApi.registerBus({ ...buses, Location });

    if (!result.ok) {
      setuploadVisible(false);
      return alert(result.data.message);
    }

    setuploadVisible(false);
    setDoneVisible(true);
    resetForm();
  };
  const modalfinish = () => {
    setDoneVisible(false);
    navigation.navigate("Home");
  };

  const loadRoutes = async () => {
    const response = await routesApi.getBusRoutes();
    if (!response.ok) {
      console.log(response.problem);
      return setError1(true);
    }
    setError1(false);
    var i,
      routesTest = [];
    for (i = 0; i < response.data.length; i++) {
      routesTest.push({
        label: response.data[i]["name"],
        value: response.data[i]["_id"],
      });
    }

    setRoutesNames(routesTest);
  };

  const getserviceproviderName = async () => {
    const response = await serviceproviderApi.getServiceProviders();
    if (!response.ok) {
      console.log(response.problem);
      return setError2(true);
    }
    setError2(false);
    var i,
      providerNames = [];
    for (i = 0; i < response.data.length; i++) {
      providerNames.push({
        label: response.data[i]["name"],
        value: response.data[i]["_id"],
      });
    }

    setserviceproviderName(providerNames);
    //await console.log(routesNames);
  };

  return (
    <>
      <UploadModal
        onDone={ondone}
        progress={progress}
        visible={uploadVisible}
      />
      <Done finishFunc={modalfinish} donevisible={donevisible} />
      <Screen style={{ padding: 10 }}>
        <Formik
          initialValues={{
            fullname: "",
            email: "",
            phone: "",
            password: "",
            busno: "",
            route: null,
            serviceprovider: null,
            images: [],
          }}
          onSubmit={BusSubmit}
          validationSchema={validationSchemac}
        >
          {({
            handleChange,
            handleSubmit,
            errors,
            setFieldTouched,
            touched,
            values,
            setFieldValue,
          }) => (
            <>
              <TextInputLayout
                autoCapitalize="words"
                icon="md-person"
                placeholder="Full Namexxx"
                onBlur={() => setFieldTouched("fullname")}
                autoCorrect={false}
                //onChangeText={handleChange("fullname")}
                onChangeText={(text) => setFieldValue("fullname", text)}
                value={values.fullname}
              />
              <ErrorMessage
                visible={touched.fullname}
                error={errors.fullname}
              />

              <TextInputLayout
                autoCapitalize="none"
                icon="ios-phone-portrait"
                placeholder="phone Info(eg.98xxxxxxxx)"
                onBlur={() => setFieldTouched("phone")}
                autoCorrect={false}
                keyboardType="number-pad"
                // onChangeText={handleChange("phone")}
                onChangeText={(text) => setFieldValue("phone", text)}
                value={values.phone}
              />
              <ErrorMessage visible={touched.phone} error={errors.phone} />

              <TextInputLayout
                autoCapitalize="none"
                icon="md-mail"
                placeholder="email"
                onBlur={() => setFieldTouched("email")}
                autoCorrect={false}
                // onChangeText={handleChange("email")}
                onChangeText={(text) => setFieldValue("email", text)}
                value={values.email}
              />
              <ErrorMessage visible={touched.phone} error={errors.phone} />
              <TextInputLayout
                toggleicon={true}
                autoCapitalize="none"
                autoCorrect={false}
                icon="md-star"
                name="password"
                placeholder="Password"
                //clearButtonMode
                //secureTextEntry
                //keyboardType="visible-password"
                textContentType="password"
                onChangeText={(text) => setFieldValue("password", text)}
                onBlur={() => setFieldTouched("password")}
                value={values.password}
              />
              <ErrorMessage
                visible={touched.password}
                error={errors.password}
              />
              <TextInputLayout
                autoCapitalize="none"
                icon="md-bus"
                placeholder="Bus Number"
                onBlur={() => setFieldTouched("busno")}
                autoCorrect={false}
                //onChangeText={handleChange("busno")}
                onChangeText={(text) => setFieldValue("busno", text)}
                value={values.busno}
              />
              <ErrorMessage visible={touched.busno} error={errors.busno} />

              {
                <DropDownMenu
                  items={routesNames}
                  onSelectItem={(item) => setFieldValue("route", item)}
                  placeholder="Select your route"
                  selectedItem={values.route}
                  error={error1}
                  retryfunc={loadRoutes}
                />
              }
              <ErrorMessage visible={touched.route} error={errors.route} />

              {
                <DropDownMenu
                  items={serviceproviderName}
                  onSelectItem={(item) =>
                    setFieldValue("serviceprovider", item)
                  }
                  placeholder="Select a service-provider"
                  selectedItem={values.serviceprovider}
                  error={error2}
                  retryfunc={getserviceproviderName}
                />
              }
              <ErrorMessage
                visible={touched.serviceprovider}
                error={errors.serviceprovider}
              />

              <ImagePickerComponent name="images" />
              <Text style={{ fontWeight: "bold" }}>
                Upload image of your vechile
              </Text>
              <ButtonforForm title="Register" onPress={handleSubmit} />
            </>
          )}
        </Formik>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({});
