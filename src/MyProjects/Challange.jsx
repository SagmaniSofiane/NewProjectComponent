import { useState } from 'react';

export default function Scoreboard() {
  const [player, setPlayer] = useState({
    firstName: 'Ali',
    lastName: 'Sogma',
    score: 10,
  });

//   function handlePlusClick() {
//     player.score+=1;
//   }

//   function handleFirstNameChange(e) {
//     setPlayer({
//       ...player,
//       firstName: e.target.value,
//     });
//   }

//   function handleLastNameChange(e) {
//     setPlayer({
//       lastName: e.target.value
//     });
//   }

  return (
    <>
    <h2>My Challange :</h2>
      <label>
        Score: <b>{player.score}</b>
        
        <button
         onClick={(event)=>{setPlayer({...player,score:event.target.value++})}}>
        +1</button>
      </label> <br/>
      <label>
        First name:
        <input
          value={player.firstName}
          onChange={(event)=>{setPlayer({...player,firstName:event.target.value })}}
        />
      </label><br/>
      <label>
        Last name:
        <input
          value={player.lastName}
          onChange={(event)=> {setPlayer({...player,lastName:event.target.value})}}
        />
      </label>
    </>
  );
}
