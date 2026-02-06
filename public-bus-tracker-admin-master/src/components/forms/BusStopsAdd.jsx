import React, { useState, useContext } from "react";
import { Map, Marker, Popup, TileLayer } from "react-leaflet";
import { Container, Card, Button, Form, Tabs, Tab } from "react-bootstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useHistory } from "react-router-dom";
import { BusStopContext } from "../../context/BusStopContext";

const allStopsSchema = Yup.object().shape({
  radius: Yup.number().min(40).max(50000).required(),
});

const AllStopsAdd = () => {
  const history = useHistory();
  const [currentPos, setCurrentPos] = useState(null);
  const [key, setKey] = useState("useApi");

  const { addBusStopsUsingApi, addBusStopManually } = useContext(
    BusStopContext
  );

  const useApiFormik = useFormik({
    initialValues: {
      radius: null,
    },
    onSubmit: async (values, actions) => {
      actions.resetForm();
      await addBusStopsUsingApi({
        latitude: currentPos.lat,
        longitude: currentPos.lng,
        radius: values.radius,
      });
      history.push("/busstop");
    },
    validationSchema: allStopsSchema,
  });
  const manualaddformik = useFormik({
    initialValues: {
      name: null,
      address: null,
    },
    onSubmit: async (values, actions) => {
      actions.resetForm();
      await addBusStopManually({
        name: values.name,
        location: { latitude: currentPos.lat, longitude: currentPos.lng },
        address: values.address,
      });
      history.push("/busstop");
    },
    validationSchema: Yup.object().shape({
      name: Yup.string().min(4).max(50).required(),
      address: Yup.string().min(4).max(50).required(),
    }),
  });

  return (
    <Container>
      <Card style={{ marginTop: 100, padding: 20 }}>
        <Map
          center={[27.7173, 85.32404]}
          zoom={14}
          onClick={(e) => setCurrentPos(e.latlng)}
          style={{ minHeight: 600 }}
        >
          <TileLayer url="http://{s}.tile.osm.org/{z}/{x}/{y}.png" />
          {currentPos && (
            <Marker position={currentPos} draggable={true}>
              <Popup position={currentPos}>
                Current location:
                <pre>{JSON.stringify(currentPos, null, 2)}</pre>
              </Popup>
            </Marker>
          )}
        </Map>
        <Tabs
          activeKey={key}
          onSelect={(k) => setKey(k)}
          style={{ margin: 20 }}
        >
          <Tab
            eventKey="useApi"
            title="Add using Places API"
            style={{
              marginTop: 20,
              width: 200,
              justifyContent: "center",
            }}
          >
            <Form onSubmit={useApiFormik.handleSubmit}>
              <Form.Group>
                <Form.Label>Enter radius</Form.Label>
                <Form.Control
                  name="radius"
                  type="number"
                  onChange={useApiFormik.handleChange}
                  onBlur={useApiFormik.handleBlur}
                  placeholder="value between 40 to 50000"
                  style={{ minWidth: 300 }}
                ></Form.Control>
                {useApiFormik.errors.radius && (
                  <Form.Text className="text-muted">
                    {useApiFormik.errors.radius}
                  </Form.Text>
                )}
              </Form.Group>
              <Button
                type="submit"
                disabled={!useApiFormik.values.radius && !currentPos}
              >
                ADD STOPS
              </Button>
            </Form>
          </Tab>
          <Tab
            eventKey="manual"
            title="Add Manually"
            style={{
              marginTop: 20,
              width: 200,
              justifyContent: "center",
            }}
          >
            <Form onSubmit={manualaddformik.handleSubmit}>
              <Form.Group>
                <Form.Label>Enter Name</Form.Label>
                <Form.Control
                  name="name"
                  onChange={manualaddformik.handleChange}
                  onBlur={manualaddformik.handleBlur}
                  placeholder="Name"
                  style={{ minWidth: 300 }}
                ></Form.Control>
                {manualaddformik.errors.name && (
                  <Form.Text className="text-muted">
                    {manualaddformik.errors.name}
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group>
                <Form.Label>Enter Address</Form.Label>
                <Form.Control
                  name="address"
                  onChange={manualaddformik.handleChange}
                  onBlur={manualaddformik.handleBlur}
                  placeholder="Address"
                  style={{ minWidth: 300 }}
                ></Form.Control>
                {manualaddformik.errors.address && (
                  <Form.Text className="text-muted">
                    {manualaddformik.errors.address}
                  </Form.Text>
                )}
              </Form.Group>
              <Button
                type="submit"
                disabled={!manualaddformik.values.address && !currentPos}
              >
                ADD A STOP
              </Button>
            </Form>
          </Tab>
        </Tabs>
      </Card>
    </Container>
  );
};

export default AllStopsAdd;
