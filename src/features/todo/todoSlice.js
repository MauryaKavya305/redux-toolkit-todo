// there are 2 ways to create slice in redux toolkit
// todoSlice.js
// This file defines a "slice" of Redux state related to todos
// A slice contains:
// 1. initial state
// 2. reducer functions (logic to update state)
// 3. auto-generated actions

// Import createSlice to create reducer + actions easily
// Import nanoid to generate unique IDs for each todo
import {createSlice, nanoid} from '@reduxjs/toolkit'

// Initial state of this slice
// This state will be stored inside Redux store
const initialState = {

    // todos is an array of todo objects
    // Each todo has an id and text
    todos: [{id: 1, text: "Hello"}]
}

// Create a slice using createSlice
export const todoSlice = createSlice({

    // name is used as a prefix for action types
    // Example: todo/addTodo, todo/removeTodo
    name: 'todo',

    // initial state for this slice
    initialState,

     // reducers contain functions that update the state
    reducers: {

        // addTodo reducer
        // This function runs when addTodo action is dispatched
        addTodo: (state, action) => {

            // Create a new todo object
            const todo = {
                id: nanoid(),

                // action.payload contains the data sent while dispatching
                // Example: dispatch(addTodo("Buy milk"))
                text: action.payload
            }

             // Directly pushing into state is allowed in Redux Toolkit
            // Redux Toolkit uses Immer behind the scenes
            // Immer converts this into an immutable update
            state.todos.push(todo)
        },

         // removeTodo reducer
        // This function runs when removeTodo action is dispatched
        removeTodo: (state, action) => {

            // action.payload contains the id of the todo to remove
            // filter creates a new array without the matching todo
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
    }
})

// also needed to export this indivudial reducers along with reducer
export const {addTodo, removeTodo} = todoSlice.actions;

// to send all reducers to store
export default todoSlice.reducer