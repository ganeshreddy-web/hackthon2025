import React, { createContext, useContext, useReducer } from 'react';

interface AppState {
  projects: any[];
  reviews: any[];
  // Add other state properties as needed
}

const initialState: AppState = {
  projects: [],
  reviews: [],
};

type Action =
  | { type: 'ADD_PROJECT'; payload: any }
  | { type: 'ADD_REVIEW'; payload: any }
  | { type: 'SET_PROJECTS'; payload: any[] }
  | { type: 'SET_REVIEWS'; payload: any[] };

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | undefined>(undefined);

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'ADD_REVIEW':
      return { ...state, reviews: [...state.reviews, action.payload] };
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    case 'SET_REVIEWS':
      return { ...state, reviews: action.payload };
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};