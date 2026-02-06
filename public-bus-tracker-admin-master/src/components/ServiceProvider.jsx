import React, { useEffect, useState, useContext } from "react";
import { Container, Card, Table, Nav, Button, Modal } from "react-bootstrap";
import { Map, TileLayer, Marker, Popup } from "react-leaflet";
import { NavLink } from "react-router-dom";
import Roles from "./constants/Roles";
import apiURL from "./constants/apiURL";
import { AuthContext } from "../context/AuthContext";
import { ServiceProviderContext } from "../context/ServiceProviderContext";
import { BusContext } from "../context/BusContext";
import { busIcon, myBusIcon } from "./shared/icons";
import { MdDeleteSweep } from "react-icons/md";

const ServiceProvider = () => {
  const [currentSP, setCurrentSP] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });

  const {
    state: { allServiceProviders },
    getAllServiceProviders,
    deleteServiceProvider,
  } = useContext(ServiceProviderContext);

  const {
    state: { busesForServiceProvider },
    getBusByServiceProvider,
  } = useContext(BusContext);

  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      await getAllServiceProviders();
    })();
  }, []);

  useEffect(() => {
    let interval;
    if (currentSP) {
      interval = setInterval(async () => {
        await getBusByServiceProvider(currentSP.id);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [currentSP]);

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
            await deleteServiceProvider(deleteModal.id);
          }}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );

  return (
    <>
      {DeleteModal}
      {allServiceProviders && allServiceProviders.length > 0 && (
        <Container fluid="lg">
          <Card className="mdx-table rm-scrollbar">
            <Card.Title className="text-center mt-2">
              Service Provider Lists
            </Card.Title>
            <Table responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th className="text-center">No. of Buses</th>
                  {user.role === Roles.Admin && <th></th>}
                </tr>
              </thead>
              <tbody>
                {allServiceProviders.map((SP) => (
                  <tr
                    key={SP.id}
                    style={{ cursor: "pointer" }}
                    onClick={async () => {
                      setCurrentSP(SP);
                      await getBusByServiceProvider(SP.id);
                    }}
                  >
                    <td>
                      {SP.name}
                      {user.role === Roles.BusUser &&
                        SP.id === user.serviceProvider.id &&
                        " *"}
                    </td>
                    <td>{SP.contact}</td>
                    <td className="text-center">{SP.buses.length}</td>
                    {user.role === Roles.Admin && (
                      <td>
                        <MdDeleteSweep
                          color={"red"}
                          size={25}
                          onClick={() =>
                            setDeleteModal({ show: true, id: SP.id })
                          }
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          {user.role === Roles.Admin && (
            <Nav.Link as={NavLink} to="/serviceprovider/new">
              <Button variant="outline-info">Add Service Provider</Button>
            </Nav.Link>
          )}

          {currentSP &&
            busesForServiceProvider &&
            (busesForServiceProvider.length > 0 ? (
              <Card className="mt-4 mdx-table rm-scrollbar">
                <Card.Title className="text-center mt-2">
                  Buses for {currentSP.name}
                </Card.Title>
                <Table responsive>
                  <thead>
                    <tr>
                      <th rowSpan={2}>Active</th>
                      <th rowSpan={2}>Bus Route</th>
                      <th rowSpan={2}>Bus Number</th>
                      <th rowSpan={2}>Bus Owner</th>
                      <th rowSpan={2}>Phone</th>
                      <th rowSpan={2}>Image</th>
                      <th colSpan={2}>Location</th>
                    </tr>
                    <tr>
                      <th>Latitude</th>
                      <th>Longitude</th>
                    </tr>
                  </thead>
                  <tbody>
                    {busesForServiceProvider.map((bus) => (
                      <tr key={bus.id} style={{ cursor: "pointer" }}>
                        <td>
                          {bus.active ? (
                            <span style={{ color: "green" }}>YES</span>
                          ) : (
                            <span style={{ color: "red" }}>No</span>
                          )}
                        </td>
                        <td>{bus.busRoute.name}</td>
                        <td>{bus.busNumber}</td>
                        <td>{bus.busOwner}</td>
                        <td>{bus.user.phone}</td>
                        <td>
                          <img
                            src={`${apiURL}${bus.image}`}
                            alt={bus.image}
                            height={40}
                          />
                        </td>
                        <td>{bus.location.latitude}</td>
                        <td>{bus.location.longitude}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                <Map
                  center={
                    user.role === Roles.BusUser &&
                    currentSP.id === user.serviceProvider.id
                      ? [user.location.latitude, user.location.longitude]
                      : [
                          busesForServiceProvider[0].location.latitude,
                          busesForServiceProvider[0].location.longitude,
                        ]
                  }
                  zoom={13}
                  style={{ minHeight: 600 }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                  />

                  {busesForServiceProvider.map((bus) => (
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
            ) : busesForServiceProvider.length === 0 ? (
              <h4> No Buses for {currentSP.name} </h4>
            ) : null)}
        </Container>
      )}
    </>
  );
};

export default ServiceProvider;
