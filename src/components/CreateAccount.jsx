import {useState} from "react";
import {createAccount} from "../services/api";

export default function CreateAccount(){

const [accountno,setAccountno] = useState("");
const [balance,setBalance] = useState("");

const submit = async () =>{
 await createAccount(1,{
    accountno,
    balance
 })
 alert("Account Created")
}

return(

<div className="p-6">

<h2 className="text-xl font-bold mb-4">Create Account</h2>

<input
className="border p-2 w-full mb-3"
placeholder="Account Number"
onChange={(e)=>setAccountno(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Balance"
onChange={(e)=>setBalance(e.target.value)}
/>

<button
onClick={submit}
className="bg-blue-800 text-white px-4 py-2 rounded">
Create
</button>

</div>

)
}