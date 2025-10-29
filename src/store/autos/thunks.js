// // import * as types from './types';
// // import {
// //   getAutosAPI,
// //   getAutoPorIdAPI,
// //   crearAutoAPI,
// //   actualizarAutoAPI,
// //   eliminarAutoAPI
// // } from './restCalls';

// // /**
// //  * Obtener todos los autos
// //  */
// // export const getAutos = () => async (dispatch) => {
// //   dispatch({ type: types.GET_AUTOS_REQUEST });
// //   try {
// //     const response = await getAutosAPI();
    
// //     // ✅ Extraer de response.Response
// //     const data = response.Response || response;
// //     const autos = data.autos || [];
    
// //     dispatch({ 
// //       type: types.GET_AUTOS_SUCCESS, 
// //       payload: Array.isArray(autos) ? autos : [] 
// //     });
    
// //     return { success: true, data: autos };
// //   } catch (error) {
// //     const errorMsg = error.response?.data?.message || error.message || 'Error al obtener autos';
// //     dispatch({ 
// //       type: types.GET_AUTOS_FAILURE, 
// //       payload: errorMsg 
// //     });
// //     return { success: false, error: errorMsg };
// //   }
// // };

// // /**
// //  * Obtener auto por ID
// //  */
// // export const getAutoPorId = (id) => async (dispatch) => {
// //   dispatch({ type: types.GET_AUTO_BY_ID_REQUEST });
// //   try {
// //     const response = await getAutoPorIdAPI(id);
    
// //     // ✅ Extraer de response.Response
// //     const data = response.Response || response;
// //     const auto = data.auto || data;
    
// //     dispatch({ 
// //       type: types.GET_AUTO_BY_ID_SUCCESS, 
// //       payload: auto 
// //     });
    
// //     return { success: true, data: auto };
// //   } catch (error) {
// //     const errorMsg = error.response?.data?.message || error.message || 'Error al obtener auto';
// //     dispatch({ 
// //       type: types.GET_AUTO_BY_ID_FAILURE, 
// //       payload: errorMsg 
// //     });
// //     return { success: false, error: errorMsg };
// //   }
// // };

// // /**
// //  * Crear nuevo auto
// //  */
// // export const crearAuto = (auto) => async (dispatch) => {
// //   console.log('📝 Creando auto:', auto);
// //   dispatch({ type: types.CREATE_AUTO_REQUEST });
// //   try {
// //     const response = await crearAutoAPI(auto);
// //     console.log('📦 Respuesta crear:', response);
    
// //     // ✅ Extraer de response.Response
// //     const data = response.Response || response;
// //     const nuevoAuto = data.auto || data;
    
// //     console.log('✅ Auto creado:', nuevoAuto);
    
// //     dispatch({ 
// //       type: types.CREATE_AUTO_SUCCESS, 
// //       payload: nuevoAuto 
// //     });
    
// //     // Refrescar lista
// //     dispatch(getAutos());
    
// //     return { success: true, data: nuevoAuto };
// //   } catch (error) {
// //     console.error('❌ Error al crear:', error);
// //     const errorMsg = error.response?.data?.message || error.message || 'Error al crear auto';
// //     dispatch({ 
// //       type: types.CREATE_AUTO_FAILURE, 
// //       payload: errorMsg 
// //     });
// //     return { success: false, error: errorMsg };
// //   }
// // };

// // /**
// //  * Actualizar auto existente
// //  */
// // export const actualizarAuto = (id, auto) => async (dispatch) => {
// //   console.log('✏️ Actualizando auto:', id, auto);
// //   dispatch({ type: types.UPDATE_AUTO_REQUEST });
// //   try {
// //     const response = await actualizarAutoAPI(id, auto);
// //     console.log('📦 Respuesta actualizar:', response);
    
// //     dispatch({ 
// //       type: types.UPDATE_AUTO_SUCCESS, 
// //       payload: { id, auto } 
// //     });
    
// //     console.log('✅ Refrescando lista...');
// //     // Refrescar lista
// //     dispatch(getAutos());
    
// //     return { success: true };
// //   } catch (error) {
// //     console.error('❌ Error al actualizar:', error);
// //     const errorMsg = error.response?.data?.message || error.message || 'Error al actualizar auto';
// //     dispatch({ 
// //       type: types.UPDATE_AUTO_FAILURE, 
// //       payload: errorMsg 
// //     });
// //     return { success: false, error: errorMsg };
// //   }
// // };

// // /**
// //  * Eliminar auto
// //  */
// // export const eliminarAuto = (id) => async (dispatch) => {
// //   console.log('🗑️ 1. Intentando eliminar auto ID:', id);
// //   dispatch({ type: types.DELETE_AUTO_REQUEST });
// //   try {
// //     console.log('🌐 2. Llamando API eliminar...');
// //     const response = await eliminarAutoAPI(id);
// //     console.log('📦 3. Respuesta eliminar:', response);
    
// //     dispatch({ 
// //       type: types.DELETE_AUTO_SUCCESS, 
// //       payload: id 
// //     });
    
// //     console.log('✅ 4. Refrescando lista...');
// //     dispatch(getAutos());
    
// //     return { success: true };
// //   } catch (error) {
// //     console.error('❌ 5. Error al eliminar:', error);
// //     const errorMsg = error.response?.data?.message || error.message || 'Error al eliminar auto';
// //     dispatch({ 
// //       type: types.DELETE_AUTO_FAILURE, 
// //       payload: errorMsg 
// //     });
// //     return { success: false, error: errorMsg };
// //   }
// // };
// // src/store/autos/autosThunks.js
// // src/store/autos/thunks.js
// import * as autosService from '../../services/autosService';
// import {
//   setLoading,
//   setError,
//   setAutos,
//   addAuto,
//   updateAuto,
//   removeAuto,
//   setAutoActual
// } from './autoSlice';

// /**
//  * Obtener todos los autos
//  */
// export const fetchAutos = () => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
//     dispatch(setError(null));
    
//     console.log('🟡 fetchAutos: Iniciando llamada al servicio...');
//     const autos = await autosService.obtenerVehiculos();
//     console.log('🟢 fetchAutos: Vehículos obtenidos:', autos);
    
//     dispatch(setAutos(autos));
    
//     return { success: true, data: autos };
    
//   } catch (error) {
//     console.error('🔴 fetchAutos: Error:', error);
//     const errorMessage = error.message || 'Error al cargar los vehículos';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };

// /**
//  * Obtener un auto por ID
//  */
// export const fetchAutoPorId = (id) => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
    
//     const auto = await autosService.obtenerVehiculoPorId(id);
    
//     dispatch(setAutoActual(auto));
//     dispatch(setLoading(false));
    
//     return { success: true, data: auto };
    
//   } catch (error) {
//     const errorMessage = error.message || 'Error al cargar el vehículo';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };

// /**
//  * Crear un nuevo auto
//  */
// export const crearNuevoAuto = (auto) => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
    
//     const result = await autosService.crearVehiculo(auto);
    
//     if (result.success) {
//       if (result.data) {
//         dispatch(addAuto(result.data));
//       } else {
//         await dispatch(fetchAutos());
//       }
      
//       dispatch(setLoading(false));
//       return result;
//     } else {
//       dispatch(setError(result.error));
//       return result;
//     }
    
//   } catch (error) {
//     const errorMessage = error.message || 'Error al crear el vehículo';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };

// /**
//  * Actualizar un auto existente
//  */
// export const actualizarAutoExistente = (id, auto) => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
    
//     const result = await autosService.actualizarVehiculo(id, auto);
    
//     if (result.success) {
//       if (result.data) {
//         dispatch(updateAuto(result.data));
//       } else {
//         await dispatch(fetchAutos());
//       }
      
//       dispatch(setLoading(false));
//       return result;
//     } else {
//       dispatch(setError(result.error));
//       return result;
//     }
    
//   } catch (error) {
//     const errorMessage = error.message || 'Error al actualizar el vehículo';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };

// /**
//  * Eliminar un auto
//  */
// export const eliminarAutoExistente = (id) => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
    
//     const result = await autosService.eliminarVehiculo(id);
    
//     if (result.success) {
//       dispatch(removeAuto(id));
//       dispatch(setLoading(false));
//       return result;
//     } else {
//       dispatch(setError(result.error));
//       return result;
//     }
    
//   } catch (error) {
//     const errorMessage = error.message || 'Error al eliminar el vehículo';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };

// /**
//  * Buscar vehículos disponibles
//  */
// export const fetchVehiculosDisponibles = () => async (dispatch) => {
//   try {
//     dispatch(setLoading(true));
    
//     const autos = await autosService.buscarVehiculosDisponibles();
    
//     dispatch(setAutos(autos));
    
//     return { success: true, data: autos };
    
//   } catch (error) {
//     const errorMessage = error.message || 'Error al cargar vehículos disponibles';
//     dispatch(setError(errorMessage));
//     return { success: false, error: errorMessage };
//   }
// };