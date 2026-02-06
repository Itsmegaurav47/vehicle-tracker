import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "getAllServiceProviders":
      return { ...state, allServiceProviders: action.payload };
    case "loading":
      return { ...state, isLoadingInServiceProvider: true };
    case "loaded":
      return { ...state, isLoadingInServiceProvider: false };
    default:
      return state;
  }
};

const getAllServiceProviders = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get("/serviceprovider");
    dispatch({ type: "getAllServiceProviders", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};
const addServiceProvider = (dispatch) => async (values) => {
  dispatch({ type: "loading" });
  const { name, contact } = values;
  try {
    await pbt.post("/serviceProvider", {
      name,
      contact,
    });
    getAllServiceProviders(dispatch)();
  } catch (err) {
    console.log(err);
  }
  dispatch({ type: "loaded" });
};

const deleteServiceProvider = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.delete(`/serviceProvider/${id}`);
    await getAllServiceProviders(dispatch)();
  } catch (err) {
    console.log(err);
  }
  dispatch({ type: "loaded" });
};

export const {
  Context: ServiceProviderContext,
  Provider: ServiceProviderProvider,
} = createDataContext(
  reducer,
  {
    getAllServiceProviders,
    addServiceProvider,
    deleteServiceProvider,
  },
  {
    allServiceProviders: null,
    isLoadingInServiceProvider: false,
  }
);
