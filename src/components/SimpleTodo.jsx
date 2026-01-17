import React from 'react'

// useSelector → used to READ data from Redux store
// useDispatch → used to SEND actions to Redux store
import { useSelector, useDispatch } from 'react-redux'

// Import the removeTodo action creator
// This action will be dispatched when delete button is clicked
import {removeTodo} from '../features/todo/todoSlice'

function Todos() {

  // useSelector gives access to Redux store state
    // state here refers to the entire Redux store
    // Since in store.js we passed only todoReducer,
    // state directly contains { todos: [...] }
    const todos = useSelector(state => state.todos)

     // useDispatch returns the dispatch function
    // dispatch is used to send actions to Redux
    const dispatch = useDispatch()

  return (
    <>

    {/* Heading */}
    <div>Todos</div>

     {/* List of todos */}
    <ul className="list-none">

      {/* Loop through each todo from Redux store */}
        {todos.map((todo) => (
          <li
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"

            // key is required by React to track list items
            key={todo.id}
          >
            <div className='text-white'>{todo.text}</div>

            {/* delete button  */}
            <button

             // On click, dispatch removeTodo action
              // todo.id is passed as payload
              // This triggers removeTodo reducer in todoSlice
             onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos