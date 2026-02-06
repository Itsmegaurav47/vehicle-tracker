import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import * as serviceWorker from "./serviceWorker";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-select/dist/react-select.css";
import "react-virtualized/styles.css";
import "react-virtualized-select/styles.css";
import "./main.css";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from "./context/AuthContext";
import { UserProvider } from "./context/UserContext";
import { ServiceProviderProvider } from "./context/ServiceProviderContext";
import { BusStopProvider } from "./context/BusStopContext";
import { BusProvider } from "./context/BusContext";
import { BusRouteProvider } from "./context/BusRouteContext";

ReactDOM.render(
  <React.StrictMode>
    <AuthProvider>
      <ServiceProviderProvider>
        <BusStopProvider>
          <BusProvider>
            <BusRouteProvider>
              <SearchProvider>
                <UserProvider>
                  <App />
                </UserProvider>
              </SearchProvider>
            </BusRouteProvider>
          </BusProvider>
        </BusStopProvider>
      </ServiceProviderProvider>
    </AuthProvider>
  </React.StrictMode>,
  document.getElementById("root")
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
