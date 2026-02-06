import React, { useContext, useEffect, useState } from "react";
import { Nav, Button } from "react-bootstrap";
import "../../style/Dashboard.css";
import { NavLink } from "react-router-dom";
import Roles from "../constants/Roles";
import { AuthContext } from "../../context/AuthContext";
import { BusContext } from "../../context/BusContext";

const SideBar = () => {
  const {
    state: { user },
    getUser,
  } = useContext(AuthContext);

  const {
    editBusLocation,
    toggleActive,
    /* REMOVE THIS AFTER DEMO */
    getCoordinatesForDemo,
    state: { coordinatesForDemo },
    /*---------------------------- */
  } = useContext(BusContext);

  const toggleHandler = async () => {
    await toggleActive();
    await getUser();
  };

  /* REMOVE THIS AFTER DEMO */
  const [demoMode, setDemoMode] = useState(false);
  useEffect(() => {
    let interval,
      counter = 0;
    if (demoMode && coordinatesForDemo) {
      interval = setInterval(async () => {
        counter = counter + 5;
        if (counter > coordinatesForDemo.length) {
          counter = 0;
          coordinatesForDemo.reverse();
        }
        await editBusLocation(coordinatesForDemo[counter++]);
      }, 3000);
    }
    if (!demoMode) {
      clearInterval(interval);
      counter = 0;
    }
    return () => clearInterval(interval);
  }, [coordinatesForDemo, demoMode]);

  const startDemo = async () => {
    setDemoMode(true);
    await getCoordinatesForDemo(user.busRoute.id);
  };
  const stopDemo = async () => {
    setDemoMode(false);
  };
  /* ------------------------------------------- */

  return (
    <Nav
      className="col-md-12 d-none d-md-block bg-light sidebar"
      activeKey="/home"
    >
      <Nav.Item>
        <Nav.Link as={NavLink} to="/">
          <Button block variant="outline-info">
            Search
          </Button>
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="/serviceprovider" eventKey="bus">
          <Button block variant="outline-info">
            Service Providers
          </Button>
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="/bus" eventKey="bus">
          <Button block variant="outline-info">
            Buses
          </Button>
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="/busroute">
          <Button block variant="outline-info">
            Bus Routes
          </Button>
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="/busstop">
          <Button block variant="outline-info">
            Bus Stops
          </Button>
        </Nav.Link>
      </Nav.Item>
      {user && user.role === Roles.Admin && (
        <>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/users">
              <Button block variant="outline-info">
                All Users
              </Button>
            </Nav.Link>
          </Nav.Item>

          <Nav.Item>
            <Nav.Link as={NavLink} to="/bus/unverified">
              <Button block variant="warning">
                Unverified Buses
              </Button>
            </Nav.Link>
          </Nav.Item>

          <Nav.Item>
            <Nav.Link as={NavLink} to="/admin/new">
              <Button block variant="info">
                Create New Admin
              </Button>
            </Nav.Link>
          </Nav.Item>
        </>
      )}
      {user && user.role === Roles.BusUser && (
        <>
          <Nav.Item>
            <Nav.Link as={NavLink} to="/mybus">
              <Button block variant="info" style={{ width: "100%" }}>
                My Bus
              </Button>
            </Nav.Link>
          </Nav.Item>
          {user.verified && (
            <Nav.Item>
              <div className="nav-link">
                <Button
                  block
                  variant={user.active ? "danger" : "success"}
                  onClick={toggleHandler}
                >
                  {user.active ? "STOP SHARING" : "START SHARING"}
                </Button>
              </div>
            </Nav.Item>
          )}
          {/* REMOVE THIS AFTER DEMO */}
          {user.verified && user.active && (
            <Nav.Item>
              <div className="nav-link">
                <Button
                  block
                  variant={!demoMode ? "success" : "danger"}
                  onClick={!demoMode ? startDemo : stopDemo}
                >
                  {!demoMode ? "START DEMO" : "STOP DEMO"}
                </Button>
              </div>
            </Nav.Item>
          )}
          {/* --------------------------------*/}
        </>
      )}
      {user && user.role === Roles.NormalUser && (
        <Nav.Item>
          <Nav.Link as={NavLink} to="/user/track">
            <Button block variant="warning" style={{ width: "100%" }}>
              Track Bus
            </Button>
          </Nav.Link>
        </Nav.Item>
      )}
    </Nav>
  );
};

export default SideBar;
