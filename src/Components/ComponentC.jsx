import ComponentD from "./ComponentD";
import React , {useContext,memo} from "react";
import { AgeContext } from "./ComponentA";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment, decrement , reset} from '../features/counter/counterSlice';

function ComponentC(){

const Age = useContext(AgeContext)
console.log("Component C Rendered")
// const [count, setCount] = React.useState(0);
const count = useSelector((state) => state.counter.value);
const reduxAge = useSelector((state) => state.formData.age);
const dispatch = useDispatch();

    return (
        <>

        <div className="Box"> 
        <h1>Component C</h1>

        <h2>{count}</h2>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increment())}>+</button>
        <h3>You're  {Age} Years Old</h3>
        <h3>You're  {reduxAge} Years Old (Redux) </h3>

        <ComponentD />
        </div>
        </>
    )
    }
    
    export default memo(ComponentC) ;