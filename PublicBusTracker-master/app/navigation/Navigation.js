import React, { useState,useContext,useEffect } from "react";
import  AppLoading  from "expo-app-loading";
import { NavigationContainer } from "@react-navigation/native";
//import navigations
import WithoutUserNav from "./WithoutUserNav";
import WithUserNav from "./WithUserNav";

import {Context as AuthContext} from "../context/AuthContext"

export default ()=>{

    const {
        state: { user, isLoadingInAuth, errorMessage },
        getUser,
      } = useContext(AuthContext);
    const [isReady,setIsReady]=useState(false)
    
      useEffect(() => {
        (async () => {
          await getUser();
          setIsReady(true);
        })();
      }, []);
    
      if (!isReady)
      return (
        <AppLoading/>
      );

    return (
    <NavigationContainer>
        {user ? <WithUserNav /> : <WithoutUserNav />}
    </NavigationContainer>
    );
}