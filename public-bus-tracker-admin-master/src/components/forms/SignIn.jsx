import React, { useContext } from "react";
import { useFormik } from "formik";
import { Form, Button, Container, Card, Alert } from "react-bootstrap";
import * as Yup from "yup";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const [short, long] = ["Too Short!", "Too Long!"];

const adminSchema = Yup.object().shape({
  emailorphone: Yup.string().min(5, short).max(100, long).required(),
  password: Yup.string().min(5, short).max(100, long).required(),
});

const AdminAdd = () => {
  const {
    state: { errorMessage },
    signin,
    getUser,
  } = useContext(AuthContext);

  const { handleBlur, handleChange, handleSubmit, values, errors } = useFormik({
    initialValues: {
      emailorphone: "",
      password: "",
    },
    onSubmit: async ({ emailorphone, password }, actions) => {
      actions.resetForm();
      await signin({ emailorphone, password });
      await getUser();
    },
    validationSchema: adminSchema,
  });

  return (
    <Container className="ml-auto mr-auto mt-5">
      <Card className="p-3 w-50 ml-auto mr-auto">
        <Card.Title className="text-center">Sign In</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Email or Phone Number</Form.Label>
            <Form.Control
              type="text"
              name="emailorphone"
              placeholder="Enter email or phone..."
              onBlur={handleBlur}
              value={values.emailorphone}
              onChange={handleChange}
            />
            {errors.emailorphone && (
              <Form.Text className="text-muted">
                {errors.emailorphone}
              </Form.Text>
            )}
          </Form.Group>

          <Form.Group>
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
          <Button variant="info" type="submit">
            Sign In
          </Button>
        </Form>
        {errorMessage && (
          <Alert variant="danger" className="mt-2">
            {errorMessage}
          </Alert>
        )}
        <div className="mt-4">
          Don't have an account. <NavLink to="/signup"> Sign Up Here </NavLink>
        </div>

        <div className="mt-1">
          Want to register a Bus ?
          <NavLink to="/registerbus"> Register Bus Here </NavLink>
        </div>
      </Card>
    </Container>
  );
};

export default AdminAdd;
