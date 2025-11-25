import React, { useRef, useReducer, useEffect, createContext , useMemo} from "react";
import ComponentB from "./ComponentB";
import formReducer, { initialFormState } from "./formReducer";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment, decrement , reset} from '../features/counter/counterSlice';
import { setName, setAge, setCity} from '../features/counter/formSlice';

// Contexts
export const NameContext = createContext();
export const AgeContext = createContext();
export const CityContext = createContext();

// Counter reducer
// function CountReducer(count, action) {
//   switch (action.type) {
//     case "increment":
//       return count + 1;
//     case "decrement":
//       return count - 1;
//     case "reset":
//       return 0;
//     default:
//       return count;
//   }
// }



function ComponentA() {
  const inputNameRef = useRef();
  const inputAgeRef = useRef();
  const inputCityRef = useRef();
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
   const [formState, dispatchForm] = useReducer(formReducer, initialFormState);
  // const [count, dispatchCount] = useReducer(CountReducer, 0);

  // Form submission
  const handleSubmit = () => {
    dispatchForm({
      type: "InputChange",
      payload: {
        name: inputNameRef.current.value,
        age: inputAgeRef.current.value,
        city: inputCityRef.current.value,
      },
    });

      // update Redux
  dispatch(setName(inputNameRef.current.value,));
  dispatch(setAge(inputAgeRef.current.value));
  dispatch(setCity(inputCityRef.current.value));

  }

  // useEffect(() => {

  //   alert("Count Changed")

  // },[count]);


  // Counter handlers
  // const handleIncrement = () => dispatchCount({ type: "increment" });
  // const handleDecrement = () => dispatchCount({ type: "decrement" });
  // const handleReset = () => dispatchCount({ type: "reset" });

  console.log("Component A Rendered")
  console.time("ExpensiveOperation")
const VeryExpensiveArray =useMemo(() => {

    const items = []
    for (let i = 0; i <100000000; i++) {
        items.push(i)
    } 
    
    return items
},[])
console.timeEnd("ExpensiveOperation")


const formatFunction = (num) => {
    // Simulate an expensive operation
    return num + 1;
  }



// runs only when 'users' changes

  return (
    <>
      {/* Counter Section */}

    

    


      <div>

     

        <h3>la taille de Table est : {VeryExpensiveArray.length}</h3>


        <h1>Counter: {count}</h1>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>

      {/* Form Section */}
      <div className="Box">
        <h2>Form Data</h2>

        <div>
          <label>Name:</label>
          <br />
          <input type="text" ref={inputNameRef} />
          <br />
          <label>Age:</label>
          <br />
          <input type="number" ref={inputAgeRef} />
          <br />
          <label>City:</label>
          <br />
          <input type="text" ref={inputCityRef} />
          <br />
          <button onClick={handleSubmit}>Submit</button>
        </div>

        <div style={{ marginTop: "20px" }}>
          <h3>Form State:</h3>
          <pre>{JSON.stringify(formState, null, 2)}</pre>
        </div>

        {/* Context Providers */}
        <NameContext.Provider value={formState.name}>
          <AgeContext.Provider value={formState.age}>
            <CityContext.Provider value={formState.city}>
              <ComponentB  />
            </CityContext.Provider>
          </AgeContext.Provider>
        </NameContext.Provider>
      </div>
    </>
  );
}

export default ComponentA;
