import React, { useEffect, useState, useContext } from "react";
import { Container, Card, Table, Nav, Button, Modal } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import Roles from "./constants/Roles";
import apiURL from "./constants/apiURL";
import { AuthContext } from "../context/AuthContext";
import { UserContext } from "../context/UserContext";
import { MdDeleteSweep } from "react-icons/md";

const Users = () => {
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });

  const {
    state: { allUsers },
    getAllUsers,
    deleteUser,
  } = useContext(UserContext);

  const {
    state: { user },
  } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      await getAllUsers();
    })();
  }, []);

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
            await deleteUser(deleteModal.id);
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
      {allUsers && allUsers.length > 0 && (
        <Container>
          <Card className="mdx-table rm-scrollbar">
            <Card.Title className="text-center mt-2">User Lists</Card.Title>
            <Table responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Image</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{`${user.firstName} ${user.lastName}`}</td>
                    <td>{user.user.email}</td>
                    <td>{user.user.phone}</td>

                    <td>
                      <img
                        src={`${apiURL}${user.image}`}
                        alt={user.image}
                        height={40}
                      />
                    </td>

                    <td>
                      <MdDeleteSweep
                        color={"red"}
                        size={25}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                          setDeleteModal({ show: true, id: user.user.id })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          {user.role === Roles.Admin && (
            <Nav.Link as={NavLink} to="/User/new">
              <Button variant="outline-info">Add User</Button>
            </Nav.Link>
          )}
        </Container>
      )}
    </>
  );
};

export default Users;
