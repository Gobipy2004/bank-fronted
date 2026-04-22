export default function Sidebar({setPage}){

return(

<div className="h-screen w-64 bg-[#0b1a33] text-white p-6">

<h1 className="text-2xl font-bold mb-10 text-blue-400">
SecureBank
</h1>

<ul className="space-y-6">

<li onClick={()=>setPage("dashboard")}
className="cursor-pointer hover:text-blue-400">
Dashboard
</li>

<li onClick={()=>setPage("accounts")}
className="cursor-pointer hover:text-blue-400">
Accounts
</li>

<li onClick={()=>setPage("transfer")}
className="cursor-pointer hover:text-blue-400">
Transfer Money
</li>

<li onClick={()=>setPage("loan")}
className="cursor-pointer hover:text-blue-400">
Apply Loan
</li>

<li onClick={()=>setPage("adminloan")}
className="cursor-pointer hover:text-blue-400">
Admin Loan Panel
</li>

<li onClick={()=>setPage("profile")}
className="cursor-pointer hover:text-blue-400">
Profile
</li>

<li
onClick={()=>setPage("createAccount")}
className="cursor-pointer hover:text-blue-400">

Create Account

</li>

</ul>

</div>

)

}