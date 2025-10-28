import React, { useState } from "react";
export default function FirstCom() {
const [name, setName] = useState("Ali");

function changing (){
    setName ((elem)=>(elem==="Ali"? "Ahmed":"Ali"))
  
  }
  return (
    <>
      <h1> Hello:{name} </h1>
      <button onClick={changing}>Click</button>
    </>
  );
}

