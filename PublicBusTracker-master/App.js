import React from "react";
import { LogBox } from "react-native";

//import contexts
import { Provider as BusStopsProvider } from "./app/context/BusStopsContext";
import { Provider as BusRoutesProvider } from "./app/context/BusRoutesContext";
import { Provider as BusProvider } from "./app/context/BusContext";
import { Provider as AuthProvider } from "./app/context/AuthContext";

import Navigation from "./app/navigation/Navigation"

//import components
import OfflineNotice from "./app/components/offlineNotice";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
]);
LogBox.ignoreLogs([
  "Your project is accessing the following APIs from a deprecated global rather than a module import: Constants (expo-constants).",
]);
LogBox.ignoreAllLogs();

export default function App() {
  
  return (
    <AuthProvider>
        <OfflineNotice />
        <BusRoutesProvider>
          <BusProvider>
            <BusStopsProvider>
              <Navigation />
            </BusStopsProvider>
          </BusProvider>
        </BusRoutesProvider>
    </AuthProvider>
  );
}
