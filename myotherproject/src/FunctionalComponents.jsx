import React , { useState } from "react";


// function FunctionalComponent(){
//     return (
//         <div>
//             <p>This is a functional component.</p>
//         </div>
//     )
// }

const FunctionalComponent = (props) => {
    const [count, setCount] = useState(0);
    // const increment = () => {
    //     setCount(count + 1);
    // }
    // const decrement = () => {
    //     setCount(count - 1);
    // } 

    const [name, setName] = useState("");
    const [data, setData] = useState("");

    const [ChangeName, setChangeName ] = useState("hello");
    
    return (
    <div>
        <div>
            <p>This is a functional component.</p>
            
            {/* <button onClick={() => decrement() }> click to add 1 </button> */}
            <button onClick={ () => setCount(count - 1) }> click to subtract 1 </button>
            {/* <button onClick={() => increment() }> click to add 1 </button> */}
            <button onClick={ () => setCount(count + 1) }> click to add 1 </button>
            <h1> { count } </h1>
            <br />
            <br />
            
            <input placeholder='name'onChange={ (e) => setName(e.target.value) }/>
            <br/>
            <input placeholder='data' onChange={ (e) => setData(e.target.value) } />
            <br/>
            <button>submit</button> 
            <br />  
            <br />
            <p> Who's name is { name } . </p>
            <br />
            <br />
            <p> Who's data is { data } . </p>
        </div>
        <div>
            <input placeholder="Type name" onChange={ (e) => setChangeName(e.target.value) } />
            <button onClick={ () => props.setName(ChangeName) }>Change Name</button>
            <br />
            <br />
            <p>who is { props.name } ?</p>
        </div>
    </div>
    )
} 

export default FunctionalComponent;