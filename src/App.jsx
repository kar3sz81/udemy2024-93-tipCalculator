//state lifting kellmajd


/*
function handleSubmit(e) {
    e.preventDefault();

    if (!description) return;

    const newItem = { description, quantity, packed: false, id: Date.now() };
    console.log(newItem);
    onAddItems(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3> Waht do you need for your 😎 trip?</h3>
      <select
        onChange={(e) => setQuantity(Number(e.target.value))}
        value={quantity}
      >
        {
          [
            1, 2, 3, 4, 5, 6, 7, 8,
          ].map((num) => (
            <option value={num} key={num}>
              {num}
            </option>
          ))
        }
       
      </select>
      <input
        type="text"
        placeholder="Item.."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button> Add</button>
    </form>
  );
}
*/

 {/*<option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>*/}

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [bill,setBill]=useState("")
const[tipPCNT1,setTipPCNT1]=useState(0.05)
const[tipPCNT2,setTipPCNT2]=useState(0.05)



  return (
    <div>
      <TheBillQuestion bill={bill} setBill={setBill}/>  
      <SatisfactionQuestion tipPCNT={tipPCNT1} setTipPCNT={setTipPCNT1}>
        How did u liked it?
      </SatisfactionQuestion>
      <SatisfactionQuestion  tipPCNT={tipPCNT2} setTipPCNT={setTipPCNT2}>
        How did ur Friend liked it?
      </SatisfactionQuestion>
      {bill>0 &&
      <>
      <Result tipPCNT1={tipPCNT1} tipPCNT2={tipPCNT2} bill={bill}/>
      <ResetButon setBill={setBill} setTipPCNT1={setTipPCNT1} setTipPCNT2={setTipPCNT2} bill={bill}/>
      </>}
      </div>
  )
}

export default App

function TheBillQuestion({setBill,bill}){
  console.log(bill)
  return(
 <div style={{display: "flex"}}>
      <div>
        how much was the bill?
      </div>
      <div>
        <input type="text" placeholder='please number only..'value={bill} onChange={e=>setBill(Number(e.target.value))}/>
      </div>

   
    </div>
)}

function SatisfactionQuestion({tipPCNT,setTipPCNT, children}){

  return(
    <div style={{display: "flex"}}>
    {children}
    <select value={tipPCNT} onChange={e=>setTipPCNT(Number(e.target.value))}>
      <option value={0.05}>little-5%</option>
      <option value={0.1}>more-10%</option>
      <option value={0.15}>good much-15%</option>
      <option value={0.2}>very much-20%</option>
    </select>
    </div>
  )
}

function Result({tipPCNT1,tipPCNT2,bill}){
  console.log(tipPCNT1,tipPCNT2)
  return(
  <div>
    The result is crazy:{"  "}{bill*(1+(tipPCNT1+tipPCNT2)/2)}
  </div>
  )
}

function ResetButon({setTipPCNT1,setTipPCNT2,setBill,bill}){

  function zeroAll(){
  setBill("")
  setTipPCNT1(0.05)
  setTipPCNT2(0.05)
}

  return(
    

  <button onClick={zeroAll}>reset</button>

)}
