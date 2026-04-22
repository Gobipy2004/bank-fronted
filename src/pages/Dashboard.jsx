export default function Dashboard(){

return(

<div>

<h1 className="text-3xl font-bold mb-6">
Dashboard
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-gradient-to-r from-blue-800 to-blue-500 text-white p-6 rounded-xl">
Balance
<h2 className="text-2xl mt-3">
₹ 50,000
</h2>
</div>

<div className="bg-gradient-to-r from-green-700 to-green-400 text-white p-6 rounded-xl">
Accounts
<h2 className="text-2xl mt-3">
2
</h2>
</div>

<div className="bg-gradient-to-r from-red-700 to-red-400 text-white p-6 rounded-xl">
Loans
<h2 className="text-2xl mt-3">
1
</h2>
</div>

</div>

</div>

)

}