import client from "./client";
const endpoint = "/bus";

const registerBus = (myBus) => {
  const data = new FormData();
  data.append("busOwner", myBus.fullname);
  data.append("phone", myBus.phone);
  data.append("busNumber", myBus.busno);
  data.append("busRoute", myBus.route.value);
  data.append("serviceProvider", myBus.serviceprovider.value);

  if (myBus.Location) {
    data.append("longitude", myBus.Location.coords.longitude);
    data.append("latitude", myBus.Location.coords.latitude);
  }

  data.append("image", {
    name: "image",
    type: "image/jpeg",
    uri: myBus.images[0],
  });

  data.append("email", myBus.email);
  data.append("password", myBus.password);

  return client.post(endpoint, data);
};

export default {
  registerBus,
};
