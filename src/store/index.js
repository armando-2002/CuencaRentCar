// src/store/index.js
import { createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'; // named import
import rootReducer from './reducers';
import 'antd/dist/reset.css';
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
