import React, { useState, useEffect, useContext } from "react";
import { Container, Button, Card, Nav, Table, Modal } from "react-bootstrap";

import { Map, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import { busIcon, busStopIcon, myBusIcon } from "./shared/icons";

import { NavLink } from "react-router-dom";
import Roles from "./constants/Roles";
import { MdEditLocation } from "react-icons/md";
import { BusRouteContext } from "../context/BusRouteContext";
import { AuthContext } from "../context/AuthContext";
import { BusContext } from "../context/BusContext";
import { MdDeleteSweep } from "react-icons/md";

const BusRoute = () => {
  const {
    state: { allBusRoutes },
    getAllBusRoutes,
    updateBusStopsForBusRoute,
    deleteBusRoute,
  } = useContext(BusRouteContext);
  const {
    state: { busesForBusRoute },
    getBusByBusRoute,
  } = useContext(BusContext);

  const {
    state: { user },
  } = useContext(AuthContext);

  const [currentBR, setCurrentBR] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });

  useEffect(() => {
    (async () => {
      await getAllBusRoutes();
    })();
  }, []);

  const closeModal = () => {
    setDeleteModal({ show: false, id: null });
  };

  const DeleteModal = (
    <Modal show={deleteModal.show} onHide={closeModal}>
      <Modal.Header closeButton>
        <Modal.Title>Attention</Modal.Title>
      </Modal.Header>
      <Modal.Body>Do you sure want to delete? This can't be undone!</Modal.Body>
      <Modal.Footer>
        <Button variant="outline-info" onClick={closeModal}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={async () => {
            closeModal();
            await deleteBusRoute(deleteModal.id);
          }}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );

  useEffect(() => {
    let interval;
    if (currentBR) {
      interval = setInterval(async () => {
        await getBusByBusRoute(currentBR.id);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [currentBR]);

  return (
    <>
      {DeleteModal}
      {allBusRoutes && allBusRoutes.length > 0 && (
        <Container style={{ marginBottom: 50 }}>
          <Card className="mdx-table rm-scrollbar">
            <Card.Title className="text-center mt-2">Bus Route List</Card.Title>
            <Table responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th className="text-center">No. of Buses</th>
                  <th className="text-center">No. of bus stops</th>
                  <th className="text-center">
                    No. of intermediate coordinates
                  </th>
                  {user.role === Roles.Admin && (
                    <>
                      <th className="text-center">Update Stops</th>
                      <th></th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {allBusRoutes.map((BR) => (
                  <tr
                    key={BR.id}
                    style={{ cursor: "pointer" }}
                    onClick={async () => {
                      setCurrentBR(BR);
                      await getBusByBusRoute(BR.id);
                    }}
                  >
                    <td>
                      {BR.name}
                      {user.role === Roles.BusUser &&
                        BR.id === user.busRoute.id &&
                        " *"}
                    </td>
                    <td className="text-center">{BR.buses.length}</td>
                    <td className="text-center">{BR.busStops.length}</td>
                    <td className="text-center">{BR.coordinates.length}</td>
                    {user.role === Roles.Admin && (
                      <>
                        <td className="text-center">
                          <MdEditLocation
                            color={"red"}
                            size={25}
                            style={{ cursor: "pointer" }}
                            onClick={() => updateBusStopsForBusRoute(BR.id)}
                          />
                        </td>
                        <td>
                          <MdDeleteSweep
                            color={"red"}
                            size={25}
                            onClick={() =>
                              setDeleteModal({ show: true, id: BR.id })
                            }
                          />
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
          {user.role === Roles.Admin && (
            <Nav.Link as={NavLink} to="busroute/new">
              <Button variant="outline-info">Add new Bus Route</Button>
            </Nav.Link>
          )}

          {currentBR && (
            <Card>
              <Card.Title style={{ alignSelf: "center", marginTop: "5px" }}>
                Bus Route : {currentBR.name}
              </Card.Title>
              <Map
                center={
                  user.role === Roles.BusUser &&
                  currentBR.id === user.busRoute.id
                    ? [user.location.latitude, user.location.longitude]
                    : [
                        currentBR.coordinates[0].latitude,
                        currentBR.coordinates[0].longitude,
                      ]
                }
                zoom={13}
                style={{ minHeight: 600 }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                />
                <Polyline
                  positions={currentBR.coordinates.map((el) => [
                    el.latitude,
                    el.longitude,
                  ])}
                  color={"blue"}
                />

                {currentBR.busStops.map(({ stop, rank }) => (
                  <Marker
                    position={[stop.location.latitude, stop.location.longitude]}
                    key={stop.id}
                    icon={busStopIcon}
                  >
                    <Popup>
                      <span>{stop.name}</span>
                      <br />
                      <span>{stop.address}</span>
                      <br />

                      <span>Rank: {rank}</span>
                      <br />

                      <span>
                        {stop.location.latitude},{stop.location.longitude}
                      </span>
                    </Popup>
                  </Marker>
                ))}
                {busesForBusRoute &&
                  busesForBusRoute.length > 0 &&
                  busesForBusRoute.map((bus) => (
                    <Marker
                      position={[bus.location.latitude, bus.location.longitude]}
                      key={bus.id}
                      icon={
                        user.role === Roles.BusUser && user.id === bus.id
                          ? myBusIcon
                          : busIcon
                      }
                    >
                      <Popup>
                        <span>{bus.busOwner}</span>
                        <br />

                        <span>{bus.user.phone}</span>
                        <br />
                        <span>{bus.busNumber}</span>
                        <br />

                        <span>
                          {bus.location.latitude},{bus.location.longitude}
                        </span>
                      </Popup>
                    </Marker>
                  ))}
              </Map>
            </Card>
          )}
        </Container>
      )}
    </>
  );
};

export default BusRoute;
