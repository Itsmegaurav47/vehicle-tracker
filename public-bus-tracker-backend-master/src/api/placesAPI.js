const axios = require("axios");
const config = require("config");

const PLACES_API_KEY = config.get("PLACES_API_KEY");
const stops = [];

const addStops = (data) => {
  data.forEach((element) => {
    each = {
      name: null,
      location: { latitude: null, longitude: null },
      address: null,
    };
    const {
      name,
      vicinity,
      geometry: {
        location: { lat, lng },
      },
    } = element;
    each.name = name;
    each.address = vicinity;
    each.location.latitude = lat;
    each.location.longitude = lng;
    stops.push(each);
  });
};

exports.getStopsFromPlacesApi = async (latitude, longitude, radius) => {
  let response;
  response = await axios.get(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
    {
      params: {
        location: latitude + "," + longitude,
        radius,
        type: "transit_station",
        key: PLACES_API_KEY,
      },
    }
  );
  //   console.log(response.data);
  addStops(response.data.results);

  // let next_page_token = response.data.next_page_token;

  // setTimeout(async () => {
  //   response = await axios.get(
  //     `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
  //     {
  //       params: {
  //         pagetoken: next_page_token,
  //         key: PLACES_API_KEY,
  //       },
  //     }
  //   );
  //   addStops(response.data.results);
  // console.log(response.data.next_page_token);
  // }, 1500);
  // console.log("here" + stops.length);
  // return [];
  return stops;
};
