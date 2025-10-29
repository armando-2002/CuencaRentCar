// src/store/reducers.js
import { combineReducers } from 'redux';
import autosReducer from './autos/autosReducer';
import usuarioReducer from './usuarios/usuarioReducer';
import reservasReducer from './reservas/reservaReducer';
const rootReducer = combineReducers({
  usuarios: usuarioReducer,
  autos: autosReducer,  
  reservas:reservasReducer,
});

export default rootReducer;

