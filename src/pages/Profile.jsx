export default function Profile({user}){

return(

<div className="bg-white p-6 w-96 shadow rounded">

<h2 className="text-2xl mb-4">
Profile
</h2>

<p>Name: {user.name}</p>

<p>Email: {user.email}</p>

</div>

)

}