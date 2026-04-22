import {useState} from "react";

export default function Transfer(){

const [from,setFrom]=useState("");
const [to,setTo]=useState("");
const [amount,setAmount]=useState("");

const send=()=>{

alert("Transfer API create later")

}

return(

<div>

<h2 className="text-2xl mb-5">
Money Transfer
</h2>

<div className="bg-white p-6 w-96 shadow rounded">

<input
placeholder="from account"
className="border p-2 w-full mb-3"
onChange={(e)=>setFrom(e.target.value)}
/>

<input
placeholder="to account"
className="border p-2 w-full mb-3"
onChange={(e)=>setTo(e.target.value)}
/>

<input
placeholder="amount"
className="border p-2 w-full mb-3"
onChange={(e)=>setAmount(e.target.value)}
/>

<button
onClick={send}
className="bg-blue-900 text-white w-full p-2">
Transfer
</button>

</div>

</div>

)
}