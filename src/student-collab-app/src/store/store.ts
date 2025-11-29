import { createContext, useContext, useReducer } from 'react';

// Define the initial state of the store
const initialState = {
  projects: [],
  reviews: [],
  user: null,
};

// Define actions
const ACTIONS = {
  ADD_PROJECT: 'ADD_PROJECT',
  REMOVE_PROJECT: 'REMOVE_PROJECT',
  ADD_REVIEW: 'ADD_REVIEW',
  SET_USER: 'SET_USER',
};

// Create a reducer function to manage state changes
const reducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_PROJECT:
      return { ...state, projects: [...state.projects, action.payload] };
    case ACTIONS.REMOVE_PROJECT:
      return { ...state, projects: state.projects.filter(project => project.id !== action.payload) };
    case ACTIONS.ADD_REVIEW:
      return { ...state, reviews: [...state.reviews, action.payload] };
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };
    default:
      return state;
  }
};

// Create a context for the store
const StoreContext = createContext();

// Create a provider component
export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

// Create a custom hook to use the store
export const useStore = () => {
  return useContext(StoreContext);
};