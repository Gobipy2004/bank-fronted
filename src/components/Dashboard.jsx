export default function Dashboard(){

  return(
    <div className="grid grid-cols-3 gap-6 p-6">

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold">Total Balance</h2>
        <p className="text-3xl text-green-600 mt-2">₹ 50,000</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold">Active Loans</h2>
        <p className="text-3xl text-red-500 mt-2">2</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold">Accounts</h2>
        <p className="text-3xl text-blue-600 mt-2">3</p>
      </div>

    </div>
  )
}