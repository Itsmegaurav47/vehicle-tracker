import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "search":
      return { ...state, searchResults: action.payload };
    case "loading":
      return { ...state, isLoadingInSearch: true };
    case "loaded":
      return { ...state, isLoadingInSearch: false };
    default:
      return state;
  }
};

const search = (dispatch) => async (startStop, endStop) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.post(`/busroute/search`, {
      startStop,
      endStop,
    });
    dispatch({ type: "search", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

export const {
  Context: SearchContext,
  Provider: SearchProvider,
} = createDataContext(
  reducer,
  {
    search,
  },
  {
    searchResults: null,
    isLoadingInSearch: false,
  }
);
