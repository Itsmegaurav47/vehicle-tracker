import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { UserContext } from "../../context/UserContext";
import { BusContext } from "../../context/BusContext";
import { BusStopContext } from "../../context/BusStopContext";
import * as Yup from "yup";
import { Container, Card, Button, Form, Alert } from "react-bootstrap";
import { useFormik } from "formik";
import { Map, TileLayer, Marker, Popup } from "react-leaflet";
import { busIcon } from "../shared/icons";
import VirtualizedSelect from "react-virtualized-select";

const [short, long] = ["Too Short!", "Too Long!"];

const trackSchema = Yup.object().shape({
  //   bus: Yup.string().min(5, short).max(50, long).required(),
  busStop: Yup.string().min(5, short).max(50, long).required(),
});

const TrackBus = () => {
  const {
    state: { activeBuses },
    getAllActiveBuses,
  } = useContext(BusContext);
  const {
    state: { busStopsForBusRoute },
    getBusStopsByBusRoute,
  } = useContext(BusStopContext);
  const {
    state: { user },
    getUser,
  } = useContext(AuthContext);

  const {
    state: { trackInfo },
    startTracking,
    checkForTrackedBus,
    stopTracking,
  } = useContext(UserContext);

  useEffect(() => {
    const interval = setInterval(async () => {
      await getAllActiveBuses();
      if (user.trackingParams.active) {
        await checkForTrackedBus();
        await getUser();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [user, trackInfo]);

  const [currentBus, setCurrentBus] = useState(null);

  const {
    handleBlur,
    handleChange,
    handleSubmit,
    values,
    setFieldValue,
  } = useFormik({
    initialValues: {
      bus: "",
      busStop: "",
    },
    onSubmit: async (values, actions) => {
      await startTracking(currentBus.id, values.busStop);
      await getUser();
      actions.resetForm();
    },
    validationSchema: trackSchema,
  });

  const [optionsForBusStops, setOptionsForBusStops] = useState(null);

  useEffect(() => {
    (async () => {
      if (busStopsForBusRoute) {
        setOptionsForBusStops(
          Array.from(busStopsForBusRoute, (busStop) => {
            return { label: busStop.name, value: busStop.id };
          })
        );
      }
    })();
  }, [busStopsForBusRoute]);

  return (
    <>
      {activeBuses && activeBuses.length > 0 && (
        <Container>
          <h1>Track Bus</h1>
          <Map
            center={[
              activeBuses[0].location.latitude,
              activeBuses[0].location.longitude,
            ]}
            zoom={10}
            style={{ minHeight: 300, margin: 20, marginBottom: 50 }}
          >
            <TileLayer
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {activeBuses.map((bus) => (
              <Marker
                position={[bus.location.latitude, bus.location.longitude]}
                key={bus.id}
                icon={busIcon}
              >
                <Popup>
                  <span>{bus.busOwner}</span>
                  <br />
                  <span>{bus.user.phone}</span>
                  <br />
                  <span>{bus.busNumber}</span>
                  <br />

                  <span>
                    {bus.location.latitude},{bus.location.longitude}
                  </span>
                  <br />
                  {!user.trackingParams.active && (
                    <Button
                      size="sm"
                      onClick={async () => {
                        setCurrentBus(bus);
                        await getBusStopsByBusRoute(bus.busRoute.id);
                      }}
                    >
                      Track This Bus
                    </Button>
                  )}
                </Popup>
              </Marker>
            ))}
          </Map>

          {trackInfo && trackInfo.sendNotification && (
            <Alert className="text-center" variant="primary">
              {trackInfo.message}
            </Alert>
          )}

          <Card className="mt-3 p-3 w-50 ml-auto mr-auto">
            <Container>
              <Form onSubmit={handleSubmit}>
                {!user.trackingParams.active ? (
                  <>
                    <Form.Group>
                      <Form.Label>Bus</Form.Label>
                      <Form.Control
                        type="text"
                        name="bus"
                        placeholder={
                          currentBus
                            ? currentBus.busNumber
                            : "Please select a bus from map"
                        }
                        onBlur={handleBlur}
                        value={currentBus ? currentBus.busNumber : ""}
                        onChange={handleChange}
                        disabled
                      />
                    </Form.Group>
                    <Form.Group>
                      <Form.Label>Bus Stop</Form.Label>
                      <VirtualizedSelect
                        joinValues
                        clearable={false}
                        name="busStop"
                        value={values.busStop}
                        options={optionsForBusStops}
                        onChange={(choice) =>
                          setFieldValue("busStop", choice.value)
                        }
                        disabled={
                          !busStopsForBusRoute &&
                          !currentBus &&
                          user.trackingParams.active
                        }
                      />
                    </Form.Group>

                    <Button
                      variant="info"
                      type="submit"
                      disabled={!currentBus && !values.busStop}
                    >
                      Start Tracking
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="danger"
                    type="submit"
                    onClick={async () => {
                      await stopTracking();
                      await getUser();
                    }}
                  >
                    Stop Tracking
                  </Button>
                )}
              </Form>
            </Container>
          </Card>
        </Container>
      )}
    </>
  );
};

export default TrackBus;
