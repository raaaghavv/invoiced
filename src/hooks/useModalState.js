import { useReducer } from "react";

// Template modes
export const TEMPLATE_MODES = {
  SELECTION: "",
  HTML: "html",
  DOCX: "docx",
};

// Reducer for modal state
const modalReducer = (state, action) => {
  switch (action.type) {
    case "SET_MODE":
      return { ...state, mode: action.payload, error: "" };
    case "SET_NAME":
      return { ...state, name: action.payload, error: "" };
    case "SET_TEMPLATE":
      return { ...state, template: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "RESET":
      return {
        mode: TEMPLATE_MODES.SELECTION,
        name: "",
        template: "",
        error: "",
      };
    default:
      return state;
  }
};

// Custom hook
export const useModalState = () => {
  const [state, dispatch] = useReducer(modalReducer, {
    mode: TEMPLATE_MODES.SELECTION,
    name: "",
    template: "",
    error: "",
  });

  return {
    state,
    setMode: (mode) => dispatch({ type: "SET_MODE", payload: mode }),
    setName: (name) => dispatch({ type: "SET_NAME", payload: name }),
    setTemplate: (template) =>
      dispatch({ type: "SET_TEMPLATE", payload: template }),
    setError: (error) => dispatch({ type: "SET_ERROR", payload: error }),
    reset: () => dispatch({ type: "RESET" }),
  };
};
