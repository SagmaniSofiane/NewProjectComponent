import { useState } from "react";

export default function InputForm() {
  const [name, setName] = useState("");  
  return (
    <>
      <label> Name : </label> 
      <input value={name} onChange={(event)=>{setName(event.target.value)}} /> <hr/>
     
    </>
  );
}



