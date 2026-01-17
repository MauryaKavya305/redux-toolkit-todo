// store.js
// This file is responsible for creating the Redux store
// The store holds the entire global state of the application

// Import configureStore from Redux Toolkit
// configureStore is a helper function that:
// - creates the Redux store
// - automatically sets up Redux DevTools
// - automatically adds useful middleware
// store is created
import {configureStore} from  '@reduxjs/toolkit';

// Import the reducer created in todoSlice
// This reducer knows how to update the todo state
import todoReducer from '../features/todo/todoSlice';

// takes object as input
// Create and export the Redux store
// configureStore takes an object as an argument
export const store = configureStore({

     // reducer defines how the state is updated
    // Here we are passing our todoReducer
    // Since there is only one slice, we pass it directly
    // If there were multiple slices, we would pass an object
    reducer: todoReducer
})