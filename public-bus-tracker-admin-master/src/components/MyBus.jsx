import React, { useContext,  } from "react";
import { Container } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import BusInfo from "./BusInfo";

const MyBus = () => {
  const {
    state: { user },
  } = useContext(AuthContext);

  return <Container>{user && <BusInfo bus={user} />}</Container>;
};

export default MyBus;
