import React, { useEffect, useContext, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { MdDeleteSweep, MdEditLocation } from "react-icons/md";
import { useFormik } from "formik";
import { Map, TileLayer, Marker, Popup } from "react-leaflet";
import { busIcon, myBusIcon } from "./shared/icons";
import Roles from "./constants/Roles";
import apiURL from "./constants/apiURL";
import { AuthContext } from "../context/AuthContext";
import { BusContext } from "../context/BusContext";

const Bus = () => {
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [editModal, setEditModal] = useState({ show: false, id: null });
  const [currentBus, setCurrentBus] = useState(null);
  const {
    state: { allVerifiedBuses },
    getAllVerifiedBuses,
    deleteBus,
    editBusLocationById,
  } = useContext(BusContext);
  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    const interval = setInterval(async () => {
      await getAllVerifiedBuses();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const closeModal = () => {
    setDeleteModal({ show: false, id: null });
    setEditModal({ show: false, id: null });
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
            await deleteBus(deleteModal.id);
          }}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );

  const { handleBlur, handleChange, handleSubmit, values } = useFormik({
    initialValues: {
      longitude: "",
      latitude: "",
    },
    onSubmit: async (values, actions) => {
      console.log(values);
      actions.resetForm();
      await editBusLocationById(editModal.id, values);
      await getAllVerifiedBuses();
      closeModal();
    },
  });

  const EditModal = (
    <Modal show={editModal.show} onHide={closeModal}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Bus</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Row>
            <Form.Group as={Col}>
              <Form.Label>Latitude</Form.Label>
              <Form.Control
                name="latitude"
                type="text"
                placeholder="eg 27.5"
                value={values.latitude}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </Form.Group>
          </Form.Row>
          <Form.Row>
            <Form.Group as={Col}>
              <Form.Label>longitude</Form.Label>
              <Form.Control
                name="longitude"
                type="text"
                placeholder="eg 85.65"
                value={values.longitude}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </Form.Group>
          </Form.Row>
          <Button variant="danger" type="submit">
            SAVE
          </Button>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-info" onClick={closeModal}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );

  return (
    <>
      {DeleteModal}
      {EditModal}
      {allVerifiedBuses && allVerifiedBuses.length > 0 && (
        <Container>
          <Map
            center={
              currentBus
                ? [currentBus.location.latitude, currentBus.location.longitude]
                : user.role === Roles.BusUser
                ? [user.location.latitude, user.location.longitude]
                : [
                    allVerifiedBuses[0].location.latitude,
                    allVerifiedBuses[0].location.longitude,
                  ]
            }
            zoom={currentBus ? 16 : 14}
            style={{ minHeight: 600, margin: 20, marginBottom: 50 }}
          >
            <TileLayer
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {allVerifiedBuses.map((bus) => (
              <Marker
                position={[bus.location.latitude, bus.location.longitude]}
                key={bus.id}
                icon={
                  user.role === Roles.BusUser && user.id === bus.id
                    ? myBusIcon
                    : busIcon
                }
                opacity={bus.active ? "1" : "0.6"}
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
                    <br />
                  </span>
                  {bus.active ? (
                    <span style={{ color: "green" }}>Active</span>
                  ) : (
                    <span style={{ color: "red" }}>Inactive</span>
                  )}
                </Popup>
              </Marker>
            ))}
          </Map>
          <Row>
            <Col>
              <h4 className="text-center mt-3 mb-2">
                Got {allVerifiedBuses.length} results for buses.
              </h4>
              <Card className="mdx-table rm-scrollbar">
                <Card.Title className="text-center mt-2">All Buses</Card.Title>
                <Table responsive>
                  <thead>
                    <tr>
                      <th rowSpan={2}>Active</th>
                      <th rowSpan={2}>Service Provider</th>
                      <th rowSpan={2}>Bus Route</th>
                      <th rowSpan={2}>Bus Number</th>
                      <th rowSpan={2}>Bus Owner</th>
                      <th rowSpan={2}>Phone</th>
                      <th rowSpan={2}>Image</th>
                      <th colSpan={2}>Location</th>
                      {user.role === Roles.Admin && (
                        <>
                          <th rowSpan={2}>Delete</th>
                          <th rowSpan={2}>Edit Location</th>
                        </>
                      )}
                    </tr>
                    <tr>
                      <th>Latitude</th>
                      <th>Longitude</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allVerifiedBuses.map((bus) => (
                      <tr
                        key={bus.id}
                        style={{ cursor: "pointer" }}
                        onClick={() => setCurrentBus(bus)}
                      >
                        <td>
                          {bus.active ? (
                            <span style={{ color: "green" }}>YES</span>
                          ) : (
                            <span style={{ color: "red" }}>No</span>
                          )}
                          {user.role === Roles.BusUser &&
                            user.id === bus.id &&
                            " *"}
                        </td>
                        <td>{bus.serviceProvider.name}</td>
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
                        {user.role === Roles.Admin && (
                          <td>
                            <MdDeleteSweep
                              color={"red"}
                              size={25}
                              onClick={() =>
                                setDeleteModal({ show: true, id: bus.id })
                              }
                            />
                          </td>
                        )}
                        {user.role === Roles.Admin && (
                          <td>
                            <MdEditLocation
                              color={"red"}
                              size={25}
                              onClick={() =>
                                setEditModal({ show: true, id: bus.id })
                              }
                            />
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
};

export default Bus;
