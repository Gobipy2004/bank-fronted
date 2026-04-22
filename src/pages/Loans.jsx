import {useEffect,useState} from "react";
import API from "../services/api";

export default function Loans(){

const [data,setData] = useState([]);

useEffect(()=>{

load();

},[])

const load = async ()=>{

const res = await API.get(
"/loan/user/1"
)

setData(res.data)

}

return(

<div>

<h2 className="text-2xl font-bold mb-5">
Loans
</h2>

<table className="w-full bg-white shadow">

<thead className="bg-red-700 text-white">

<tr>

<th className="p-3">
Amount
</th>

<th>
Status
</th>

</tr>

</thead>

<tbody>

{
data.map(l=>(

<tr className="border">

<td className="p-3">
₹ {l.amount}
</td>

<td>
{l.status}
</td>

</tr>

))
}

</tbody>

</table>

</div>

)

}