import React, { useContext } from "react";
import { useFormik } from "formik";
import { Form, Button, Container, Card, Col, Alert } from "react-bootstrap";
import * as Yup from "yup";
import { AuthContext } from "../../context/AuthContext";

const [short, long] = ["Too Short!", "Too Long!"];

const adminSchema = Yup.object().shape({
  email: Yup.string().min(5, short).max(100, long).required(),
  phone: Yup.string().min(5, short).max(100, long).required(),
  password: Yup.string().min(5, short).max(100, long).required(),
});

const AdminAdd = () => {
  const {
    state: { errorMessage },
    createAdmin,
  } = useContext(AuthContext);

  const { handleBlur, handleChange, handleSubmit, values, errors } = useFormik({
    initialValues: {
      email: "",
      phone: "",
      password: "",
    },
    onSubmit: async ({ email, phone, password }, actions) => {
      actions.resetForm();
      await createAdmin({ email, phone, password });
    },
    validationSchema: adminSchema,
  });

  return (
    <Container style={{ marginTop: 50 }}>
      <Card style={{ padding: 50 }}>
        <Card.Title>Add New Admin</Card.Title>
        <Form onSubmit={handleSubmit} style={{ margin: 20 }}>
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
          </Form.Row>
          <Button variant="info" type="submit">
            Create Admin
          </Button>
        </Form>
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      </Card>
    </Container>
  );
};

export default AdminAdd;
