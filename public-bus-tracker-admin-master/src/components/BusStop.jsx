import React, { useEffect, useContext } from "react";
import { Map as LeafletMap, TileLayer, Marker, Popup } from "react-leaflet";
import { Container, Nav, Button } from "react-bootstrap";

import { NavLink } from "react-router-dom";
import { busStopIcon } from "./shared/icons";

import Roles from "./constants/Roles";
import { BusStopContext } from "../context/BusStopContext";
import { AuthContext } from "../context/AuthContext";
const BusStop = () => {
  const {
    state: { allBusStops },
    getAllBusStops,
  } = useContext(BusStopContext);
  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      await getAllBusStops();
    })();
  }, []);

  return (
    <Container style={{ marginTop: 20, textAlign: "center" }}>
      {allBusStops && allBusStops.length > 0 && (
        <>
          <h4>Got {allBusStops.length} results for bus stops.</h4>
          <LeafletMap
            center={[
              allBusStops[0].location.latitude,
              allBusStops[0].location.longitude,
            ]}
            zoom={13}
            style={{ minHeight: 600 }}
          >
            <TileLayer
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {allBusStops.map((busStop) => (
              <Marker
                position={[
                  busStop.location.latitude,
                  busStop.location.longitude,
                ]}
                key={busStop.id}
                icon={busStopIcon}
              >
                <Popup>
                  <span>{busStop.name}</span> <br />
                  <span>{busStop.address}</span>
                  <br />
                  <span>
                    {busStop.location.latitude},{busStop.location.longitude}
                  </span>
                </Popup>
              </Marker>
            ))}
          </LeafletMap>
          {user.role === Roles.Admin && (
            <Nav.Link as={NavLink} to="busstop/new">
              <Button variant="outline-info">Add Bus Stops</Button>
            </Nav.Link>
          )}
        </>
      )}
    </Container>
  );
};

export default BusStop;
