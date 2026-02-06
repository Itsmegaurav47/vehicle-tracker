import React, { useState, useContext } from "react";
import { StyleSheet, Text } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigation } from "@react-navigation/native";
import { Context as AuthContext } from "../context/AuthContext";
import Screen from "./FormComponents/Screen";
import TextInputLayout from "./FormComponents/TextInputLayout";
import ButtonforForm from "./FormComponents/ButtonforForm";
import ErrorMessage from "./FormComponents/ErrorMessage";
import SingleImageInput from "./FormComponents/SingleImageInput";
import UploadModal from "./FormComponents/UploadModal";

import Done from "./FormComponents/Done";

const [short, long] = ["Too Short!", "Too Long!"];

const validationSchemac = Yup.object().shape({
  email: Yup.string().min(5, short).max(100, long).required(),
  phone: Yup.string().min(5, short).max(100, long).required(),
  password: Yup.string().min(5, short).max(100, long).required(),
  firstName: Yup.string().min(2, short).max(100, long).required(),
  lastName: Yup.string().min(2, short).max(100, long).required(),
});

export default () => {
  const [ondone, setOndone] = useState(true);
  const [donevisible, setDoneVisible] = useState(false);
  const navigation = useNavigation();
  const [uploadVisible, setuploadVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const { signup } = useContext(AuthContext);

  const UserSubmit = async (data, { resetForm }) => {
    setProgress(0);
    setuploadVisible(true);
    const result = await signup({ ...data });

    if (!result.ok) {
      setuploadVisible(false);
      return alert(error);
    }

    setuploadVisible(false);
    setDoneVisible(true);
    resetForm();
  };
  const modalfinish = () => {
    setDoneVisible(false);
    navigation.navigate("Home");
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
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            password: "",
            image: null,
          }}
          onSubmit={UserSubmit}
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
                placeholder="First Name"
                onBlur={() => setFieldTouched("firstName")}
                autoCorrect={false}
                //onChangeText={handleChange("lastName")}
                onChangeText={(text) => setFieldValue("firstName", text)}
                value={values.firstName}
              />
              <ErrorMessage
                visible={touched.firstName}
                error={errors.firstName}
              />
              <TextInputLayout
                autoCapitalize="words"
                icon="md-person"
                placeholder="Last Name"
                onBlur={() => setFieldTouched("lastName")}
                autoCorrect={false}
                //onChangeText={handleChange("lastName")}
                onChangeText={(text) => setFieldValue("lastName", text)}
                value={values.lastName}
              />
              <ErrorMessage
                visible={touched.lastName}
                error={errors.lastName}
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
              <SingleImageInput name="image" />
              <Text style={{ fontWeight: "bold" }}>
                Upload your profile picture
              </Text>
              <ButtonforForm title="Register" onPress={handleSubmit} />
            </>
          )}
        </Formik>
      </Screen>
    </>
  );
};

const styles = StyleSheet.create({});
