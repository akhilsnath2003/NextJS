// export default function userProfile({params}:any){
//     return(
//      <div className="p-4 flex flex-wrap min-h-screen justify-center items-center ">
//     <h1 > This is a profile section</h1>
//     <hr></hr>
//     <p>User Profile : </p>
//     <span className="p-2 rounded-lg bg-amber-600">{params.id}</span>

//     </div>
//     )
// }
export default async function UserProfile({params}: {params: Promise<{ id: string }>;}) {
  const { id } = await params;

  return (
   <div className="p-4 flex flex-wrap min-h-screen justify-center items-center ">
     <h1 > This is a profile section</h1>
    <hr></hr>
    <p>User Profile : </p>
   <span className="p-2 rounded-lg bg-amber-600 text-black m-3 font-bold ">{id}</span>
    </div>
  );
}
