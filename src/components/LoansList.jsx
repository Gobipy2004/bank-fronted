import {useEffect,useState} from "react";
import {getLoansByUser} from "../services/api";

export default function LoansList(){

const [loans,setLoans] = useState([]);

useEffect(()=>{
 load();
},[])

const load = async ()=>{
const res = await getLoansByUser(1);
setLoans(res.data);
}

return(

<div className="p-6">

<h2 className="text-xl font-bold mb-4">
Loans
</h2>

<table className="w-full bg-white shadow-md">

<thead className="bg-red-700 text-white">
<tr>
<th>Amount</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{loans.map(l=>(

<tr className="border">
<td>₹ {l.amount}</td>
<td>{l.status}</td>
</tr>

))}

</tbody>

</table>

</div>

)
}