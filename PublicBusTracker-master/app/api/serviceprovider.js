import client from "./client";

const endpoint = "/serviceprovider";

const getServiceProviders = () => client.get(endpoint);

export default {
  getServiceProviders,
};
