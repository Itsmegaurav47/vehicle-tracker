import React, { useContext } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import Roles from "./components/constants/Roles";
import { AuthContext } from "./context/AuthContext";

const SignIn = React.lazy(() => import("./components/forms/SignIn"));
const Home = React.lazy(() => import("./components/Home"));
const ServiceProvider = React.lazy(() =>
  import("./components/ServiceProvider")
);

const Bus = React.lazy(() => import("./components/Bus"));
const Users = React.lazy(() => import("./components/Users"));

const MyBus = React.lazy(() => import("./components/MyBus"));
const UnverifiedBus = React.lazy(() => import("./components/UnverifiedBus"));
const ServiceProviderAdd = React.lazy(() =>
  import("./components/forms/ServiceProviderAdd")
);

const BusAdd = React.lazy(() => import("./components/forms/BusAdd"));
const BusRoute = React.lazy(() => import("./components/BusRoute"));
const BusStop = React.lazy(() => import("./components/BusStop"));
const BusRouteAdd = React.lazy(() => import("./components/forms/BusRouteAdd"));
const BusStopsAdd = React.lazy(() => import("./components/forms/BusStopsAdd"));
const AdminAdd = React.lazy(() => import("./components/forms/AdminAdd"));
const TrackBus = React.lazy(() => import("./components/forms/TrackBus"));
const Signup = React.lazy(() => import("./components/forms/Signup"));

export const LoggedInRoutes = () => {
  const {
    state: { user },
  } = useContext(AuthContext);

  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/serviceprovider" component={ServiceProvider} />
      <Route exact path="/bus" component={Bus} />
      <Route exact path="/busroute" component={BusRoute} />
      <Route exact path="/busstop" component={BusStop} />
      {user.role === Roles.Admin && (
        <>
          <Route exact path="/users" component={Users} />
          <Route exact path="/bus/unverified" component={UnverifiedBus} />
          <Route
            exact
            path="/serviceprovider/new"
            component={ServiceProviderAdd}
          />
          <Route exact path="/busroute/new" component={BusRouteAdd} />
          <Route exact path="/busstop/new" component={BusStopsAdd} />
          <Route exact path="/admin/new" component={AdminAdd} />
        </>
      )}
      {user.role === Roles.BusUser && (
        <Route exact path="/mybus" component={MyBus} />
      )}
      {user.role === Roles.NormalUser && (
        <Route exact path="/user/track" component={TrackBus} />
      )}

      <Redirect to="/" />
    </Switch>
  );
};

export const LoggedOutRoutes = () => (
  <Switch>
    <Route exact path="/" component={Home} />
    <Route exact path="/signin" component={SignIn} />
    <Route exact path="/signup" component={Signup} />
    <Route exact path="/registerbus" component={BusAdd} />
    <Redirect to="/" />
  </Switch>
);
