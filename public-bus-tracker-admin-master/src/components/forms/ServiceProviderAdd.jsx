import React, { useContext } from "react";
import { useFormik } from "formik";
import { Form, Button, Container, Card, Col } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import * as Yup from "yup";
import { ServiceProviderContext } from "../../context/ServiceProviderContext";

const ServiceProviderSchema = Yup.object().shape({
  name: Yup.string().min(5, "Too Short").max(50, "Too Long!").required(),
  contact: Yup.number("Invalid Phone number").required(),
});

const ServiceProviderAdd = () => {
  const history = useHistory();
  const { addServiceProvider } = useContext(ServiceProviderContext);

  const { handleBlur, handleChange, handleSubmit, values, errors } = useFormik({
    initialValues: { name: "", contact: "" },
    onSubmit: async (values, actions) => {
      actions.resetForm();
      await addServiceProvider(values);
      history.push("/serviceprovider");
    },
    validationSchema: ServiceProviderSchema,
  });

  return (
    <Container>
      <h1>Add new service provider </h1>

      <Card style={{ width: "auto", padding: "2rem" }}>
        <Container>
          <Form onSubmit={handleSubmit}>
            <Form.Row>
              <Form.Group as={Col}>
                <Form.Label>Service Provider Name</Form.Label>
                <Form.Control
                  name="name"
                  type="text"
                  placeholder="Name"
                  value={values.name}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                {errors.name && (
                  <Form.Text className="text-muted">{errors.name}</Form.Text>
                )}
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Contact</Form.Label>
                <Form.Control
                  type="text"
                  name="contact"
                  placeholder="Contact"
                  onBlur={handleBlur}
                  value={values.contact}
                  onChange={handleChange}
                />
                {errors.contact && (
                  <Form.Text className="text-muted">{errors.contact}</Form.Text>
                )}
              </Form.Group>
            </Form.Row>

            <Button variant="info" type="submit">
              Submit
            </Button>
          </Form>
        </Container>
      </Card>
    </Container>
  );
};

export default ServiceProviderAdd;
