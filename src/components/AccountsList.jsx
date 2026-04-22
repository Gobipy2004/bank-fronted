import {useEffect,useState} from "react";
import {getAccountsByUser} from "../services/api";

export default function AccountsList(){

const [accounts,setAccounts] = useState([]);

useEffect(()=>{
 load();
},[])

const load = async ()=>{
const res = await getAccountsByUser(1);
setAccounts(res.data);
}

return(

<div className="p-6">

<h2 className="text-xl font-bold mb-4">
Accounts
</h2>

<table className="w-full bg-white shadow-md">

<thead className="bg-blue-900 text-white">
<tr>
<th className="p-2">Account No</th>
<th>Balance</th>
</tr>
</thead>

<tbody>

{accounts.map(a=>(

<tr className="border">
<td className="p-2">{a.accountno}</td>
<td>₹ {a.balance}</td>
</tr>

))}

</tbody>

</table>

</div>

)
}