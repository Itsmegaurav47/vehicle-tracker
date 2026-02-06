import React, { useEffect, useContext, useState } from "react";
import { useFormik } from "formik";
import { Form, Button, Container, Card, Col } from "react-bootstrap";
import * as Yup from "yup";
import VirtualizedSelect from "react-virtualized-select";
import { AuthContext } from "../../context/AuthContext";
import { ServiceProviderContext } from "../../context/ServiceProviderContext";
import { BusRouteContext } from "../../context/BusRouteContext";
import { BusContext } from "../../context/BusContext";

const [short, long] = ["Too Short!", "Too Long!"];

const busSchema = Yup.object().shape({
  busNumber: Yup.string().min(5, short).max(50, long).required(),
  serviceProvider: Yup.string().min(5, short).max(50, long).required(),
  busRoute: Yup.string().min(5, short).max(50, long).required(),
  busOwner: Yup.string().min(5, "Please Select a service provider").required(),
  phone: Yup.number("Invalid Phone number").required(),
  password: Yup.string().min(5, short).max(50, long).required(),
  latitude: Yup.number().required(),
  longitude: Yup.number().required(),
});

const BusAdd = () => {
  const [image, setImage] = useState(null);

  const { getUser } = useContext(AuthContext);

  const {
    state: { allServiceProviders },
    getAllServiceProviders,
  } = useContext(ServiceProviderContext);

  const {
    state: { allBusRoutes },
    getAllBusRoutes,
  } = useContext(BusRouteContext);

  const { addBus } = useContext(BusContext);

  useEffect(() => {
    (async () => {
      await getAllServiceProviders();
      await getAllBusRoutes();
    })();
  }, []);

  const {
    handleBlur,
    handleChange,
    handleSubmit,
    values,
    errors,
    setFieldValue,
  } = useFormik({
    initialValues: {
      busNumber: "",
      serviceProvider: "",
      busRoute: "",
      busOwner: "",
      email: "",
      phone: "",
      password: "",
      longitude: "",
      latitude: "",
    },
    onSubmit: async (values, actions) => {
      await addBus(values, image);
      await getUser();
      actions.resetForm();
    },
    validationSchema: busSchema,
  });

  let serviceProviderOptions;
  if (allServiceProviders) {
    serviceProviderOptions = Array.from(allServiceProviders, (sp) => {
      return { label: sp.name, value: sp._id };
    });
  }

  let busRouteOptions;
  if (allBusRoutes) {
    busRouteOptions = Array.from(allBusRoutes, (br) => {
      return { label: br.name, value: br._id };
    });
  }

  return (
    <Container>
      <h1>Add a new Bus </h1>

      <Card style={{ width: "auto", padding: "2rem" }}>
        <Container>
          <Form onSubmit={handleSubmit}>
            <Form.Row>
              <Form.Group as={Col}>
                <Form.Label>Bus Number</Form.Label>
                <Form.Control
                  name="busNumber"
                  type="text"
                  placeholder="Bus Number. eg. Ba 1 Kha 2345"
                  value={values.busNumber}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.busNumber && (
                  <Form.Text className="text-muted">
                    {errors.busNumber}
                  </Form.Text>
                )}
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Bus Owner Name</Form.Label>
                <Form.Control
                  type="text"
                  name="busOwner"
                  placeholder="Bus Owner Name..."
                  onBlur={handleBlur}
                  value={values.busOwner}
                  onChange={handleChange}
                />
                {errors.busOwner && (
                  <Form.Text className="text-muted">
                    {errors.busOwner}
                  </Form.Text>
                )}
              </Form.Group>
            </Form.Row>
            <Form.Row>
              <Form.Group as={Col}>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter email..."
                  onBlur={handleBlur}
                  value={values.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <Form.Text className="text-muted">{errors.email}</Form.Text>
                )}
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  name="phone"
                  type="text"
                  placeholder="Phone Number"
                  value={values.phone}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <Form.Text className="text-muted">{errors.phone}</Form.Text>
                )}
              </Form.Group>
            </Form.Row>
            <Form.Row>
              <Form.Group as={Col}>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  name="password"
                  type="password"
                  placeholder="Password"
                  value={values.password}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.password && (
                  <Form.Text className="text-muted">
                    {errors.password}
                  </Form.Text>
                )}
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Service Provider</Form.Label>
                {serviceProviderOptions && (
                  <VirtualizedSelect
                    joinValues
                    clearable={false}
                    name="serviceProvider"
                    value={values.serviceProvider}
                    options={serviceProviderOptions}
                    onChange={(choice) =>
                      setFieldValue("serviceProvider", choice.value)
                    }
                  />
                )}
              </Form.Group>
              <Form.Group as={Col}>
                <Form.Label>Bus Routes</Form.Label>
                <VirtualizedSelect
                  joinValues
                  clearable={false}
                  name="busRoute"
                  value={values.busRoute}
                  options={busRouteOptions}
                  onChange={(choice) => setFieldValue("busRoute", choice.value)}
                />
              </Form.Group>
            </Form.Row>

            <Form.Group>
              <Form.Label>Location</Form.Label>
              <hr />
              <Form.Row>
                <Form.Group as={Col}>
                  <Form.Label>Latitude</Form.Label>
                  <Form.Control
                    name="latitude"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  ></Form.Control>
                  {errors.latitude && (
                    <Form.Text className="text-muted">
                      {errors.latitude}
                    </Form.Text>
                  )}
                </Form.Group>
                <Form.Group as={Col}>
                  <Form.Label>Longitude</Form.Label>
                  <Form.Control
                    name="longitude"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  ></Form.Control>
                  {errors.longitude && (
                    <Form.Text className="text-muted">
                      {errors.longitude}
                    </Form.Text>
                  )}
                </Form.Group>
              </Form.Row>
            </Form.Group>

            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={(event) => {
                setImage(event.currentTarget.files[0]);
              }}
            />

            <Button variant="info" type="submit" disabled={!image}>
              Submit
            </Button>
          </Form>
        </Container>
      </Card>
    </Container>
  );
};

export default BusAdd;
