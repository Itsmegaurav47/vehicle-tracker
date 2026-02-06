import React, { useContext, Fragment, useEffect, useState } from "react";
import {
  Navbar,
  Nav,
  Button,
  NavDropdown,
  Image,
  Spinner,
} from "react-bootstrap";
import { MdStars, MdDirectionsBus } from "react-icons/md";
import { NavLink } from "react-router-dom";
import Roles from "../constants/Roles";
import apiURL from "../constants/apiURL";
import { AuthContext } from "../../context/AuthContext";
// import { BusContext } from "../../context/BusContext";
import { BusRouteContext } from "../../context/BusRouteContext";
import { BusStopContext } from "../../context/BusStopContext";
import { SearchContext } from "../../context/SearchContext";
import { UserContext } from "../../context/UserContext";
import { ServiceProviderContext } from "../../context/ServiceProviderContext";

const NavBarComponent = () => {
  const {
    state: { user, isLoadingInAuth },
    signout,
  } = useContext(AuthContext);

  // const {
  //   state: { isLoadingInBus },
  // } = useContext(BusContext);
  const {
    state: { isLoadingInBusRoute },
  } = useContext(BusRouteContext);
  const {
    state: { isLoadingInBusStop },
  } = useContext(BusStopContext);
  const {
    state: { isLoadingInSearch },
  } = useContext(SearchContext);
  const {
    state: { isLoadingInServiceProvider },
  } = useContext(ServiceProviderContext);
  const {
    state: { isLoadingInUser },
  } = useContext(UserContext);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(
      // isLoadingInBus ||
      isLoadingInAuth ||
        isLoadingInBusRoute ||
        isLoadingInBusStop ||
        isLoadingInSearch ||
        isLoadingInUser ||
        isLoadingInServiceProvider
    );
  }, [
    // isLoadingInBus,
    isLoadingInAuth,
    isLoadingInBusRoute,
    isLoadingInBusStop,
    isLoadingInSearch,
    isLoadingInUser,
    isLoadingInServiceProvider,
  ]);

  return (
    <>
      {isLoading && (
        <Spinner
          size="lg"
          variant="info"
          animation="border"
          className="spinner-center"
        />
      )}
      <Navbar fixed bg="light" variant="light">
        <Navbar.Brand style={{ marginLeft: 40 }}>
          Public Bus Tracker
        </Navbar.Brand>
        <Nav className="mr-auto">
          <Nav.Link as={NavLink} to="/">
            Home
          </Nav.Link>
        </Nav>

        {!user && (
          <Nav className="ml-auto">
            <Nav.Link as={NavLink} to="/signin">
              <Button variant="info">Sign In</Button>
            </Nav.Link>
          </Nav>
        )}
        {user && (
          <Navbar.Collapse>
            <NavDropdown title="Account" id="basic-nav-dropdown">
              <NavDropdown.Item>
                {user.role === Roles.NormalUser && (
                  <Fragment>
                    <Image
                      style={{ height: "120px", width: "120px" }}
                      src={`${apiURL}${user.image}`}
                      roundedCircle
                    />
                  </Fragment>
                )}
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Navbar.Text>{user.email}</Navbar.Text>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Navbar.Text>{user.phone}</Navbar.Text>
              </NavDropdown.Item>

              <NavDropdown.Divider />
              <NavDropdown.Item>
                {user.role === Roles.Admin && (
                  <Fragment>
                    <MdStars
                      color={"lime"}
                      size={15}
                      style={{ marginRight: 5 }}
                    />
                    ADMIN
                  </Fragment>
                )}
                {user.role === Roles.BusUser && (
                  <Fragment>
                    <MdDirectionsBus
                      color={"lime"}
                      size={15}
                      style={{ marginRight: 5 }}
                    />
                    BUS USER
                  </Fragment>
                )}
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Button variant="outline-info" onClick={signout}>
                  Sign Out
                </Button>
              </NavDropdown.Item>
            </NavDropdown>
          </Navbar.Collapse>
        )}
      </Navbar>
    </>
  );
};

export default NavBarComponent;
