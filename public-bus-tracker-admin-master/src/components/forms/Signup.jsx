import React, { useContext, useState } from "react";
import { useFormik } from "formik";
import { Form, Button, Container, Card, Col, Alert } from "react-bootstrap";

import * as Yup from "yup";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const [short, long] = ["Too Short!", "Too Long!"];

const userSchema = Yup.object().shape({
  email: Yup.string().min(5, short).max(100, long).required(),
  phone: Yup.string().min(5, short).max(100, long).required(),
  password: Yup.string().min(5, short).max(100, long).required(),
  firstName: Yup.string().min(2, short).max(100, long).required(),
  lastName: Yup.string().min(2, short).max(100, long).required(),
});

const Signup = () => {
  const [image, setImage] = useState(null);

  const {
    state: { errorMessage },
    signup,
    getUser,
  } = useContext(AuthContext);

  const { handleBlur, handleChange, handleSubmit, values, errors } = useFormik({
    initialValues: {
      email: "",
      phone: "",
      password: "",
      firstName: "",
      lastName: "",
    },
    onSubmit: async (
      { email, phone, password, firstName, lastName },
      actions
    ) => {
      actions.resetForm();
      await signup({ email, phone, password, firstName, lastName, image });
      await getUser();
      console.log(image + "provided");
    },
    validationSchema: userSchema,
  });

  return (
    <Container className="ml-auto mr-auto mt-5">
      <Card className="p-5 w-75 ml-auto mr-auto">
        <Card.Title className="text-center">Sign Up</Card.Title>
        <Form onSubmit={handleSubmit}>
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
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Enter password..."
                onBlur={handleBlur}
                value={values.password}
                onChange={handleChange}
              />
              {errors.password && (
                <Form.Text className="text-muted">{errors.password}</Form.Text>
              )}
            </Form.Group>
          </Form.Row>
          <Form.Row>
            <Form.Group as={Col}>
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                placeholder="Enter First Name..."
                onBlur={handleBlur}
                value={values.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <Form.Text className="text-muted">{errors.firstName}</Form.Text>
              )}
            </Form.Group>
            <Form.Group as={Col}>
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                placeholder="Enter Last Name..."
                onBlur={handleBlur}
                value={values.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <Form.Text className="text-muted">{errors.lastName}</Form.Text>
              )}
            </Form.Group>
          </Form.Row>
          <Form.Row>
            <Form.Group as={Col}>
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                placeholder="Enter Phone Number..."
                onBlur={handleBlur}
                value={values.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <Form.Text className="text-muted">{errors.phone}</Form.Text>
              )}
            </Form.Group>
            <Form.Group as={Col}>
              <Form.Label>Upload Your Picture</Form.Label>
              <input
                className="mt-1"
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={(event) => {
                  setImage(event.currentTarget.files[0]);
                }}
              />
            </Form.Group>
          </Form.Row>
          <Button
            className="mt-2 mb-2"
            variant="info"
            type="submit"
            disabled={!image}
          >
            Sign Up
          </Button>
        </Form>
        <div className="d-flex flex-column mt-2">
          Already have an account? <NavLink to="/signin">Sign In Here</NavLink>
          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
        </div>
      </Card>
    </Container>
  );
};

export default Signup;
