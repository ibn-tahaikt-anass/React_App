import { useState , useEffect } from "react";


function MyApp() {

    const [count, setCount] = useState(0);
    const [name , setName] = useState("");
    const [user ,setUser] = useState({name:"Ayoub", age:25, City:"Tetouan"});

    const handleNameChange = (event) => {
        setName(event.target.value);
    }

    const handelIncrementClick = () => {
        setCount(count + 1);
        if(count === 10){
            alert("Count reached 10");
        }
    }
    const handelDecrementClick = () => {
        setCount(count - 1);
        if(count === -10){
            alert("Count reached -10");
        }
    }
    const handelResetClick = () => {
        setCount(0);
    }

    const handelUserNameChange = (event) => {
        setUser({...user, name: event.target.value});
    }
    const handelUserAgeChange = (event) => {
        setUser({...user, age: event.target.value});
    }
    const handelUserCityChange = (event) => {
        setUser({...user, City: event.target.value});
    }
    useEffect(() => {
        console.log("Component Render 1 Time")
        },[]);
  
  

  return (
    <div>
      <h1>Welcome to My React App!</h1>
      <p>This is a simple React component.</p>
        <h3>{count}</h3>
        <button onClick={handelDecrementClick}> - </button>
        <button onClick={handelResetClick}> Reset </button>
        <button onClick={handelIncrementClick}> + </button>

        {/* <div>
            <input type="text" placeholder="Enter your name" value={name} onChange={handleNameChange} />
            <h2>Your name is: {name}</h2>


        </div> */}


        <div>
            <label htmlFor="Name">Name : </label>
            <br />
            <input type="text" id="Name" onChange={handelUserNameChange} />
            <br />
            <label htmlFor="Age">Age :</label>
            <br />
            <input type="number" id="Age" onChange={handelUserAgeChange} />
            <br />
            <label htmlFor="City">City :</label>
            <br />
            <input type="text" id="City" onChange={handelUserCityChange} />
            <h2>the name is {user.name} and the age is {user.age} and the city is {user.City}</h2>
        </div>


        

    </div>
  );
}

export default MyApp;