import {
  GET_ALL_RECIPE_REQUEST,
  GET_ALL_RECIPE_SUCCESS,
  GET_ALL_RECIPE_FAILED,
  GET_DETAIL_RECIPE_REQUEST,
  GET_DETAIL_RECIPE_SUCCESS,
  GET_DETAIL_RECIPE_FAILED,
  GET_MY_RECIPE_REQUEST,
  GET_MY_RECIPE_SUCCESS,
  GET_MY_RECIPE_FAILED,
} from "../actionType";
import {
  getAllRecipe,
  getDetailRecipe,
  getMyRecipe,
} from "../../service/recipeService";

export const getAllRecipeThunk = (params) => {
  return async (dispatch) => {
    try {
      dispatch({ type: GET_ALL_RECIPE_REQUEST });
      const response = await getAllRecipe(params);

      const result = {
        data: response.data,
        metaDta: response.metaData,
      };

      dispatch({ type: GET_ALL_RECIPE_SUCCESS, payload: result });
    } catch (error) {
      dispatch({
        type: GET_ALL_RECIPE_FAILED,
        payload: error.response?.data?.message || error.message || "any error",
      });
    }
  };
};

export const getDetailRecipeThunk = (id) => {
  return async (dispatch) => {
    try {
      dispatch({ type: GET_DETAIL_RECIPE_REQUEST });
      const response = await getDetailRecipe(id);

      dispatch({ type: GET_DETAIL_RECIPE_SUCCESS, payload: response.data });
    } catch (error) {
      dispatch({
        type: GET_DETAIL_RECIPE_FAILED,
        payload: error.response?.data?.message || error.message || "any error",
      });
    }
  };
};

export const getMyRecipeThunk = (params) => {
  return async (dispatch) => {
    try {
      dispatch({ type: GET_MY_RECIPE_REQUEST });
      const response = await getMyRecipe(params);

      const result = {
        data: response.data,
        metaData: response.metaData,
      };

      dispatch({ type: GET_MY_RECIPE_SUCCESS, payload: result });
    } catch (error) {
      dispatch({
        type: GET_MY_RECIPE_FAILED,
        payload: error.response?.data?.message || error.message || "any error",
      });
    }
  };
};
