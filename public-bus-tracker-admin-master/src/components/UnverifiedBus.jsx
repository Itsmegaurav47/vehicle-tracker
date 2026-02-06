import React, { useEffect, useContext, useState, Fragment } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Modal,
} from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import { BusContext } from "../context/BusContext";

import BusInfo from "./BusInfo";
import apiURL from "./constants/apiURL";
import Roles from "./constants/Roles";

const UnverifiedBus = () => {
  const [verifyModal, setVerifyModal] = useState({ show: false, bus: null });
  const {
    state: { allUnverifiedBuses },
    getAllUnverifiedBuses,
    verifyBus,
  } = useContext(BusContext);

  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      await getAllUnverifiedBuses();
    })();
  }, []);

  const closeModal = () => {
    setVerifyModal({ show: false, bus: null });
  };

  const verifyHandler = async (id) => {
    await verifyBus(id);
    closeModal();
  };

  const VerifyModal = (
    <Modal
      show={verifyModal.show}
      onHide={closeModal}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Verify Bus</Modal.Title>
      </Modal.Header>
      {verifyModal.show && (
        <Modal.Body>
          <Card style={{ padding: 20 }}>
            <BusInfo bus={verifyModal.bus} />
            <Button
              variant="outline-info"
              onClick={() => verifyHandler(verifyModal.bus._id)}
            >
              VERIFY
            </Button>
          </Card>
        </Modal.Body>
      )}
      <Modal.Footer>
        <Button variant="outline-info" onClick={closeModal}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );

  return (
    <Fragment>
      {VerifyModal}
      <Container>
        <Row>
          {allUnverifiedBuses && allUnverifiedBuses.length > 0 && (
            <Col>
              <Card
                className="mdx-table rm-scrollbar"
                style={{ width: "auto", padding: "2rem" }}
              >
                <Card.Title style={{ alignSelf: "center", marginTop: "5px" }}>
                  All Unverified Buses
                </Card.Title>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Service Provider</th>
                      <th>Bus Route</th>
                      <th>Bus Number</th>
                      <th>Bus Owner</th>
                      <th>Contact</th>
                      <th>Image</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUnverifiedBuses.map((bus) => (
                      <tr key={bus.id} style={{ cursor: "pointer" }}>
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

                        {user.role === Roles.Admin && (
                          <Fragment>
                            <td>
                              <Button
                                onClick={() =>
                                  setVerifyModal({ show: true, bus: bus })
                                }
                              >
                                VERIFY
                              </Button>
                            </td>
                          </Fragment>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Col>
          )}
        </Row>
      </Container>
    </Fragment>
  );
};

export default UnverifiedBus;
