export const initialFormState = {
    name: "",
    age: "",
    city: "",
  };
  
  export default function formReducer(state, action) {
    switch (action.type) {
      case "InputChange":
        return {
          ...state,
          ...action.payload, // merge new form data
        };
      default:
        return state;
    }
  }
  