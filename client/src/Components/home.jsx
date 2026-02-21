import { Link, Outlet } from "react-router-dom"

const Home=()=>{
  


return(
<>
<h1>💕😂🤣home page</h1>

<Link to={`/home/add`}> add</Link>
<Link to={`/home/update`}> update</Link>
<Link to={`/home/delete`}> delete</Link>
<Link to={`/home/get`}> get</Link>

<Outlet/>
</>
)
}
export default Home