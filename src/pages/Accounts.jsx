import {useEffect,useState} from "react";
import API from "../services/api";

export default function Accounts({user}){

const [data,setData]=useState([]);

useEffect(()=>{
load();
},[])

const load=async()=>{

const res = await API.get(
`/accounts/getaccountbyuserid/${user.uid}`
)

setData(res.data)

}

return(

<div>

<h2 className="text-2xl mb-5">
Your Accounts
</h2>

<table className="w-full bg-white shadow rounded">

<thead className="bg-blue-900 text-white">

<tr>
<th>Account No</th>
<th>Balance</th>
</tr>

</thead>

<tbody>

{
data.map(a=>(

<tr className="border">

<td className="p-3">
{a.accountno}
</td>

<td>
₹ {a.balance}
</td>

</tr>

))
}

</tbody>

</table>

</div>

)

}