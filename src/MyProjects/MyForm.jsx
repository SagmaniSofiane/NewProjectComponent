import { useState } from "react";
export default function MyForms() {
  const [formInputs, setFormInputs] = useState({ name: "", email: "",age:"" ,genralInfo:"" , isStudent:false ,Country:"" , status:""  });
  return (
    <>
    <h1>My Forms :</h1>
      <form onSubmit={(event) => {
        event.preventDefault()
        console.log(formInputs)


      }} >
        <label>Name :</label>
        <input value={formInputs.name}
        onChange={(event)=> {setFormInputs({...formInputs,name:event.target.value})}}/><br /><br/>
        
        <label>Email :</label>
        <input value={formInputs.email}
        onChange={(event) =>{setFormInputs({...formInputs , email:event.target.value})}}/><br /><br/>

        <label>Age :</label>
        <input value={formInputs.age}
        onChange={(event)=>{setFormInputs({...formInputs ,age:event.target.value})} }
        /><br/><br/>

        <label>Info : </label>
        <textarea
        value={formInputs.genralInfo}
        onChange={(event)=>{ setFormInputs({...formInputs,genralInfo:event.target.value})}}
        /><br/><br/>

        <label>Country : </label>
        <select value={formInputs.value}
         onChange={(event)=>setFormInputs({...formInputs,Country:event.target.value})}>
          <option >morocco</option>
          <option >usa</option>
          <option >canada</option>
        </select><br/><br/>
        
        <label>Are You Student :</label> 
        <input type="checkbox"
        checked ={formInputs.isStudent}
        onChange={(event)=>{setFormInputs({...formInputs,isStudent:event.target.checked})}}
        /><br/><br/>

        <div>
          <input
          value="Mile"
           type="radio"
           name="status" 
          checked={formInputs.status==="Mile"}
          onChange={(event)=>{setFormInputs({...formInputs,status:event.target.value})}}
          />Mile
          <input
          value="Femile"
           type="radio"
           checked={formInputs.status==="Femile"}
           onChange={(event)=>{setFormInputs({...formInputs,status:event.target.value})}}
          />Femile
        </div> 
        <br/>

        <button>Submit</button>
        
      </form>

      <br />
    </>
  );
}
