import { useState } from "react";
import API from "../services/api";

export default function CreateAccount({user}){

const [accountno,setAccountno] = useState("");
const [balance,setBalance] = useState("");

const createAccount = async () => {

try{

await API.post(
`/accounts/saveaccount/${user.uid}`,
{
accountno: accountno,
balance: balance
}
)

alert("Account created successfully ✅")

setAccountno("")
setBalance("")

}catch(e){

alert("Error creating account")

}

}

return(

<div>

<h2 className="text-2xl font-bold mb-6">
Create Bank Account
</h2>

<div className="bg-white p-6 rounded-xl shadow w-96">

<label className="block mb-2">
Account Number
</label>

<input
value={accountno}
onChange={(e)=>setAccountno(e.target.value)}
className="border p-2 w-full mb-4"
/>


<label className="block mb-2">
Initial Balance
</label>

<input
value={balance}
onChange={(e)=>setBalance(e.target.value)}
className="border p-2 w-full mb-4"
/>


<button
onClick={createAccount}
className="bg-blue-900 text-white w-full p-2 rounded">
Create Account
</button>

</div>

</div>

)

}