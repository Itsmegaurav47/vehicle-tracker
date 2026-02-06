import * as SecureStore from "expo-secure-store";

const key = "authToken";

const storeUserToken = async (authToken) => {
  try {
    await SecureStore.setItemAsync(key, authToken);
  } catch (error) {
    console.log("Error Storing token", error);
  }
};

const storeUserRefreshToken = async (authToken) => {
  try {
    await SecureStore.setItemAsync("refreshToken", authToken);
  } catch (error) {
    console.log("Error Storing refresh token", error);
  }
};

const getUserToken = async () => {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.log("Error Getting the Token", error);
  }
};

const getUserRefreshToken = async () => {
  try {
    return await SecureStore.getItemAsync("refreshToken");
  } catch (error) {
    console.log("Error Getting the refresh Token", error);
  }
};

const removeUserToken = async () => {
  try {
    await SecureStore.deleteItemAsync(key);
    await SecureStore.deleteItemAsync("refreshToken")
  } catch (error) {
    console.log("Error deleting token", error);
  }
};

export {
  storeUserToken,
  storeUserRefreshToken,
  getUserToken,
  getUserRefreshToken,
  removeUserToken,
};
