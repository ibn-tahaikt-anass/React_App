import ComponentC from "./ComponentC";
import React , {useContext,memo} from "react";
import { NameContext } from "./ComponentA";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from '../features/counter/counterSlice';

function ComponentB() {
  const Name = useContext(NameContext);

  const count = useSelector((state) => state.counter.value);
  const reduxName = useSelector((state) => state.formData.name);

  const dispatch = useDispatch();

  console.log("Component B Rendered");

  return (
    <div className="Box"> 
      <h1>Component B</h1>

      <h2>{count}</h2>

      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(increment())}>+</button>

      <h4>Hello {Name} (Context)</h4>

      <h4>Hello {reduxName} (Redux)</h4>

      <ComponentC />
    </div>
  );
}

export default memo(ComponentB);
