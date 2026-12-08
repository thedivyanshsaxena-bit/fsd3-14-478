import { useState } from "react";

const MyButton = () => {

  const [counter, setCounter] = useState(0);
  const handleClick2=()=>{
    setCounter(counter-1);
  };
  const handelClick = () => {
    setCounter(counter + 1);
  };
  return (
    <>
      <button onClick={handelClick}>Clicked {counter}</button>
      <button onClick={handleClick2}>Clicked {counter}</button>
      <hr></hr>
    </>
  );
};

export default MyButton;