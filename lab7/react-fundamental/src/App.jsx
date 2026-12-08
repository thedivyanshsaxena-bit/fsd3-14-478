// Component - any js function returns html directory
// component can be called as html tag
// the tag must be closed
// component first character must be Capital

import { useState } from "react";
import MyButton from "./components/MyButton";
import StateTest from "./components/StateTest";
import Products from "./components/Products";

export default function App() {
  return (
    <>
      {/*<MyButton />
      <MyButton />
      <MyButton />
      <MyButton />
      <StateTest/>*/}
      <Products/>
    </>
  );
}

//import BookList from "./components/BookList"

// export default function App() {    // with export we can access our function outside this file
//   //let counter=1;
//   //const[counter,setCounter]=useState(10);   // without it value change only on console not on page
//   //function handleClick(){            // function always before return
//     //counter++;
//     //setCounter(counter+1);
//     //console.log('Counter:',counter)
//   //}
//   {return(
//    <>
//    <button style={{height:"50px",width:"100px"}}></button>
//     <h1>Hello React!</h1>
//     {/*<BookList />*/}
//     <h2>Counter: {counter}</h2>
//     <button onClick={(handleClick)}>Click Me</button>
//     </>
//   );
//   }

//     /*{return (
//   <>
//    < h1>Hello React !</h1>
//    <Hello name="Let Us C" price="355" author="Yashwant Kanitkar" />
//    <Hello name="The Song of Ice And Fire" price="500" author="R.R Martin" />
//    <Hello {...books[0]} />

//   </>);            // <></> : fragment is used to group multiple but it will work only in java script }*/}