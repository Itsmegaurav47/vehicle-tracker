import React, { useState, useEffect, useContext } from "react";
import { StyleSheet, Image } from "react-native";
import * as Yup from "yup";
import { useNavigation } from "@react-navigation/native";

import Screen from "../components/FormComponents/Screen";
import { Formik } from "formik";
import TextInputLayout from "./FormComponents/TextInputLayout";
import ButtonforForm from "./FormComponents/ButtonforForm";
import ErrorMessage from "./FormComponents/ErrorMessage";

import {Context as AuthContext} from "../context/AuthContext";

const validationSchema = Yup.object().shape({
  emailorphone: Yup.string().required().label("emailorphone"),
  password: Yup.string().required().label("Password"),
});

function LoginScreen(props) {
  const {signin,state:{errorMessage}} = useContext(AuthContext);
  const [serverMess, setServerMess] = useState();
  const navigation = useNavigation();
  const [passvisible, setPassVisible] = useState();

  // const loginCred = async ({ username, password }) => {
  //   const result = await authApi.login(username, password);
  //   if (!result.ok)
  //     return setServerMess(result.data.message), setLoginFailed(true);
  //   setLoginFailed(false);
  //   authStorage.storeUserToken(result.data.token);
  //   authStorage.storeUserRefreshToken(result.data.refreshToken);
  //   AuthContextt.setUser(jwtDecode(result.data.token));
  // };
  return (
    <Screen style={styles.container}>
      <Formik
        initialValues={{
          emailorphone: "",
          password: "",
        }}
        onSubmit={signin}
        validationSchema={validationSchema}
      >
        {({
          errors,
          setFieldTouched,
          setFieldValue,
          touched,
          values,
          handleSubmit,
        }) => (
          <>
            <TextInputLayout
              autoCapitalize="none"
              autoCorrect={false}
              name="emailorphone"
              placeholder="Email or Phone"
              onBlur={() => setFieldTouched("emailorphone")}
              onChangeText={(text) => setFieldValue("emailorphone", text)}
              value={values.emailorphone}
            />
            <ErrorMessage
              visible={touched.emailorphone}
              error={errors.emailorphone}
            />
            <TextInputLayout
              toggleicon={true}
              autoCapitalize="none"
              autoCorrect={false}
              name="password"
              placeholder="Password"
              textContentType="password"
              onChangeText={(text) => setFieldValue("password", text)}
              onBlur={() => setFieldTouched("password")}
              value={values.password}
            ></TextInputLayout>
            <ErrorMessage visible={touched.password} error={errors.password} />
            <ErrorMessage visible={errorMessage?true:false} error={serverMess} />
            <ButtonforForm title="Login" onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
});

export default LoginScreen;
