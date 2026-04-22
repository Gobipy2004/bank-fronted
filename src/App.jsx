import {useState} from "react";

import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Accounts from "./pages/Accounts";
import Transfer from "./pages/Transfer";
import ApplyLoan from "./pages/ApplyLoan";
import AdminLoan from "./pages/AdminLoan";
import Profile from "./pages/Profile";
import CreateAccount from "./pages/CreateAccount";

function App(){

const [page,setPage]=useState("login");

const [user,setUser]=useState(null);

if(!user)
return <Login setUser={setUser}/>

return(

<div className="flex">

<Sidebar setPage={setPage}/>

<div className="p-10 w-full bg-gray-100 min-h-screen">

{page=="dashboard" && <Dashboard/>}

{page=="accounts" && <Accounts user={user}/>}

{
page=="createAccount" &&
<CreateAccount user={user}/>
}

{page=="transfer" && <Transfer/>}

{page=="loan" && <ApplyLoan user={user}/>}

{page=="adminloan" && <AdminLoan/>}

{page=="profile" && <Profile user={user}/>}

</div>

</div>

)

}

export default App;