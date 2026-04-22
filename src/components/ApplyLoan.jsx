import {useState} from "react";
import {applyLoan} from "../services/api";

export default function ApplyLoan(){

const [amount,setAmount] = useState("");

const submit = async () =>{

await applyLoan(1,{
 amount,
 status:"PENDING"
})

alert("Loan Applied")
}

return(

<div className="p-6">

<h2 className="text-xl font-bold mb-4">
Apply Loan
</h2>

<input
className="border p-2 w-full mb-3"
placeholder="Loan Amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button
onClick={submit}
className="bg-green-700 text-white px-4 py-2 rounded">
Apply
</button>

</div>

)
}