// src/store/index.js
import { createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'; // named import
import rootReducer from './reducers';

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
