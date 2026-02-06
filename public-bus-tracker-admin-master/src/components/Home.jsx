import React, { useContext, useEffect, Fragment } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import * as Yup from "yup";

import { useFormik } from "formik";
import { Map, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import { startPointIcon, endPointIcon, busIcon } from "./shared/icons";
import VirtualizedSelect from "react-virtualized-select";

import { BusStopContext } from "../context/BusStopContext";
import { SearchContext } from "../context/SearchContext";

const searchSchema = Yup.object().shape({
  startStop: Yup.string().min(5, "Too Short").max(50, "Too Long!").required(),
  endStop: Yup.string().min(5, "Too Short").max(50, "Too Long!").required(),
});

const color = ["red", "green", "blue", "yellow", "maroon", "purple", "violet"];

const Home = () => {
  const {
    state: { searchResults },
    search,
  } = useContext(SearchContext);
  const {
    state: { allBusStops },
    getAllBusStops,
  } = useContext(BusStopContext);

  useEffect(() => {
    (async () => {
      await getAllBusStops();
    })();
  }, []);

  const { handleSubmit, values, setFieldValue } = useFormik({
    initialValues: { startStop: "", endStop: "" },
    onSubmit: async (values) => {
      if (values.startStop === values.endStop) {
        alert("Please select different stops");
      } else {
        await search(values.startStop, values.endStop);
      }
    },
    validationSchema: searchSchema,
  });

  let options;
  if (allBusStops) {
    options = Array.from(allBusStops, (bs) => {
      return { label: bs.name, value: bs._id };
    });
  }
  return (
    <Container>
      <h4 className="text-center mt-4">Search</h4>
      {options && (
        <Card className="mt-3 p-3 w-50 ml-auto mr-auto">
          <Container>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Start Point</Form.Label>
                <VirtualizedSelect
                  joinValues
                  clearable={false}
                  name="startStop"
                  value={values.startStop}
                  options={options}
                  onChange={(choice) =>
                    setFieldValue("startStop", choice.value)
                  }
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>End Point</Form.Label>
                <VirtualizedSelect
                  joinValues
                  clearable={false}
                  name="endStop"
                  value={values.endStop}
                  options={options}
                  onChange={(choice) => setFieldValue("endStop", choice.value)}
                />
              </Form.Group>
              <Button variant="outline-info" type="submit">
                Search
              </Button>
            </Form>
          </Container>
        </Card>
      )}

      {searchResults &&
        (searchResults.busRoutes.length > 0 ? (
          <Card>
            <Card.Title className="text-center mt-2">
              Found {searchResults.busRoutes.length} results
            </Card.Title>

            {searchResults.busRoutes.map((br) => (
              <div className="text-center mb-2">{br.name}</div>
            ))}
            <Map
              className="markercluster-map"
              center={[
                searchResults.busRoutes[0].coordinates[
                  Math.floor(searchResults.busRoutes[0].coordinates.length / 2)
                ].latitude,
                searchResults.busRoutes[0].coordinates[
                  Math.floor(searchResults.busRoutes[0].coordinates.length / 2)
                ].longitude,
              ]}
              zoom={14}
              style={{ minHeight: 600 }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
              />

              {[searchResults.start, searchResults.end].map((stop, index) => (
                <Marker
                  position={[stop.location.latitude, stop.location.longitude]}
                  key={stop._id}
                  icon={index === 0 ? startPointIcon : endPointIcon}
                >
                  <Popup>
                    <span>{stop.name}</span>
                    <br />
                    <span>{stop.address}</span>
                  </Popup>
                </Marker>
              ))}

              {searchResults.busRoutes.map((br) => (
                <Fragment>
                  <Polyline
                    key={br._id}
                    positions={br.coordinates.map((el) => [
                      el.latitude,
                      el.longitude,
                    ])}
                    color={color[Math.floor(Math.random() * color.length)]}
                  />

                  {br.buses.map((bus) => (
                    <Marker
                      position={[bus.location.latitude, bus.location.longitude]}
                      key={bus._id}
                      icon={busIcon}
                    >
                      <Popup>
                        <span>{bus.busOwner}</span>
                        <br />
                        <span>{bus.busNumber}</span>
                        <br />
                        <span>{bus.contact}</span>
                        <br />
                        <span>{bus.serviceProvider.name}</span>
                      </Popup>
                    </Marker>
                  ))}
                </Fragment>
              ))}
            </Map>
          </Card>
        ) : (
          <Alert
            variant="danger"
            className="text-center mt-5 w-50 ml-auto mr-auto"
          >
            No Results found
          </Alert>
        ))}
    </Container>
  );
};

export default Home;
