import React , {useContext} from "react";
import { CityContext  } from "./ComponentA";
import { useState, useRef, useEffect, memo} from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment, decrement , reset} from '../features/counter/counterSlice1';

const ComponentD = memo(function ComponentD(){

    
    const City = useContext(CityContext)
    console.log("Component D Rendered")
    // const [count, setCount] = React.useState(0);
const count = useSelector((state) => state.counter1.value);
const reduxCity = useSelector((state) => state.formData.city);
const dispatch = useDispatch();

    const inputElement = useRef();
    const focusElement = () => {
        inputElement.current.focus();
  }

 

  return (
    <>
        <div className="Box" onLoad={focusElement}>
        <h1>Component D</h1>
        <h2>{count}</h2>

        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increment())}>+</button>
      
      <h2>Welcome to {City}</h2>
      <h2>Welcome to {reduxCity} ( Redux)</h2>

      </div>
    </>
  );
    })
    
    export default ComponentD ;