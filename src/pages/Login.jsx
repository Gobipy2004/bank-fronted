import { useState } from "react";
import API from "../services/api";

export default function Login({ setUser }) {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const login = async () => {

const res = await API.post(
"/user/login",
{
email: email,
password: password
}
)

setUser(res.data)

}

return (

<div className="h-screen flex justify-center items-center bg-[#0b1a33]">

<div className="bg-white p-8 rounded-xl w-80 shadow">

<h2 className="text-2xl font-bold mb-5">
Login
</h2>

<input
type="email"
placeholder="Email"
className="border p-2 w-full mb-3"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-3"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={login}
className="bg-blue-900 text-white w-full p-2 rounded">
Login
</button>

</div>

</div>

)

}