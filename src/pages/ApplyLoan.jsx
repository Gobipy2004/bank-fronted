import {useState} from "react";
import API from "../services/api";

export default function ApplyLoan({user}){

const [amount,setAmount]=useState("");

const apply=async()=>{

await API.post(
`/loan/apply/${user.uid}`,
{
amount,
status:"PENDING"
})

alert("Loan Applied")

}

return(

<div>

<h2 className="text-2xl mb-5">
Apply Loan
</h2>

<input
className="border p-2 mb-3"
placeholder="amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button
onClick={apply}
className="bg-green-700 text-white p-2">
Apply
</button>

</div>

)

}