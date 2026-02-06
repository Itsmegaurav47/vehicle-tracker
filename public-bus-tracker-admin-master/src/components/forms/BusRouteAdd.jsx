import React, { useContext, useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { BusRouteContext } from "../../context/BusRouteContext";

const BusRouteAdd = () => {
  const [newBusRoute, setNewBusRoute] = useState(null);
  const { addBusRoute } = useContext(BusRouteContext);
  const history = useHistory();
  const parseFile = (file) => {
    let fileReader = new FileReader();
    fileReader.onload = async (e) => {
      let result = extractNameAndCoordinates(e.target.result);
      if (result) setNewBusRoute(result);
    };
    fileReader.readAsText(file);
  };
  const addHandler = async () => {
    await addBusRoute(newBusRoute);
    history.push("/busroute");
  };

  return (
    <Container style={{ marginTop: 200 }}>
      <Card style={{ padding: 20, height: 300 }}>
        <Card.Title> Add new bus route</Card.Title>
        <h4>Upload a KML file </h4>
        <input
          type="file"
          style={{ marginTop: 40 }}
          accept=".kml,.kmz"
          onChange={(event) => {
            const file = event.currentTarget.files[0];
            parseFile(file);
          }}
        />
        <Button
          style={{ marginTop: 20, width: 70 }}
          onClick={addHandler}
          disabled={!newBusRoute}
        >
          Add
        </Button>
      </Card>
    </Container>
  );
};

export default BusRouteAdd;

const extractNameAndCoordinates = (plainText) => {
  let parser = new DOMParser();
  let xmlDoc = parser.parseFromString(plainText, "text/xml");
  if (xmlDoc.documentElement.nodeName === "kml") {
    const name = xmlDoc.getElementsByTagName("name")[0].childNodes[0].nodeValue;
    const coordinates = toCoordsArray(
      xmlDoc.getElementsByTagName("coordinates")[0].childNodes[0].nodeValue
    );
    return { name, coordinates };
  }
  return false;
};

const toCoordsArray = (str) => {
  var regex = /[+-]?\d+(\.\d+)?/g;
  var numbers = str.match(regex).map(function (v) {
    return parseFloat(v);
  });
  const arr = [];
  for (let i = 0; i < numbers.length / 3; i++) {
    const coords = {};
    coords.longitude = numbers[i * 3];
    coords.latitude = numbers[i * 3 + 1];
    arr.push(coords);
  }
  return arr;
};
