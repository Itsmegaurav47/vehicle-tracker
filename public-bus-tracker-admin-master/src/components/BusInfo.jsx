import React, { useContext, useState } from "react";
import { Row, Col, Card, Button, Modal, Form, Image } from "react-bootstrap";
import { fieldStyle, fieldLabel } from "../style/styles";
import { BusContext } from "../context/BusContext";
import Roles from "./constants/Roles";
import { AuthContext } from "../context/AuthContext";

import { useFormik } from "formik";

import apiURL from "./constants/apiURL";

const BusInfo = ({ bus }) => {
  const [editModal, setEditModal] = useState({ show: false, id: null });

  const closeModal = () => {
    setEditModal({ show: false, id: null });
  };

  const { editBusLocation, getAllVerifiedBuses } = useContext(BusContext);


  const {
    state: { user },
  } = useContext(AuthContext);

  const { handleBlur, handleChange, handleSubmit, values } = useFormik({
    initialValues: {
      longitude: "",
      latitude: "",
    },
    onSubmit: async (values, actions) => {
      console.log(values);
      actions.resetForm();
      await editBusLocation(values);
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
      {EditModal}
      <Card
        style={{
          padding: 20,
          textAlign: "center",
          maxWidth: 800,
          alignSelf: "center",
          justifySelf: "center",
        }}
      >
        <Image
          src={`${apiURL}${bus.image}`}
          style={{ alignSelf: "center", maxWidth: 600 }}
        />
        <Row style={{ margin: 10 }}>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Bus Number</div> {bus.busNumber}
          </Col>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Bus Owner</div>
            {bus.busOwner}
          </Col>
        </Row>
        <Row style={{ margin: 10 }}>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Phone Number</div>
            {bus.phone && bus.phone}
            {bus.user.phone && bus.user.phone}
          </Col>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Service Provider</div>
            {bus.serviceProvider.name}
          </Col>
        </Row>
        <Row style={{ margin: 10 }}>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Bus Route</div>
            {bus.busRoute.name}
          </Col>
          <Col style={fieldStyle}>
            <div style={fieldLabel}>Status</div>
            {bus.verified ? (
              <h4 style={{ color: "green" }}>VERIFIED</h4>
            ) : (
              <h4 style={{ color: "red" }}>NOT VERIFIED</h4>
            )}
          </Col>
        </Row>
        {user.role === Roles.BusUser && (
          <td>
            <Button onClick={() => setEditModal({ show: true })}>
              Edit Location
            </Button>
          </td>
        )}
      </Card>
    </>
  );
};

export default BusInfo;
