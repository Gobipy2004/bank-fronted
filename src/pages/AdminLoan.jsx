import {useEffect,useState} from "react";
import API from "../services/api";

export default function AdminLoan(){

const [data,setData]=useState([]);

useEffect(()=>{
load();
},[])

const load=async()=>{

const res = await API.get("/loan/all")

setData(res.data)

}

const approve=async(id)=>{

await API.put(`/loan/approve/${id}`)

load();

}

return(

<div>

<h2 className="text-2xl mb-5">
Loan Approval Panel
</h2>

<table className="w-full bg-white">

<thead className="bg-black text-white">

<tr>
<th>Amount</th>
<th>Status</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{
data.map(l=>(

<tr className="border">

<td>{l.amount}</td>

<td>{l.status}</td>

<td>

<button
onClick={()=>approve(l.id)}
className="bg-green-700 text-white p-1">
Approve
</button>

</td>

</tr>

))
}

</tbody>

</table>

</div>

)

}