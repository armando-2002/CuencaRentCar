import * as types from './types';

const initialState = {
  autos: [],
  loading: false,
  error: null,
};

export default function autosReducer(state = initialState, action) {
  switch (action.type) {
    case types.GET_AUTOS_REQUEST:
    case types.CREATE_AUTO_REQUEST:
    case types.UPDATE_AUTO_REQUEST:
    case types.DELETE_AUTO_REQUEST:
      return { ...state, loading: true, error: null };

    case types.GET_AUTOS_SUCCESS:
      return { ...state, loading: false, autos: action.payload };

    case types.CREATE_AUTO_SUCCESS:
      return { ...state, loading: false, autos: [...state.autos, action.payload] };

    case types.UPDATE_AUTO_SUCCESS:
      return {
        ...state,
        loading: false,
        autos: state.autos.map(a => a.IdAuto === action.payload.id ? { ...a, ...action.payload.auto } : a)
      };

    case types.DELETE_AUTO_SUCCESS:
      return {
        ...state,
        loading: false,
        autos: state.autos.filter(a => a.IdAuto !== action.payload)
      };

    case types.GET_AUTOS_FAILURE:
    case types.CREATE_AUTO_FAILURE:
    case types.UPDATE_AUTO_FAILURE:
    case types.DELETE_AUTO_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
