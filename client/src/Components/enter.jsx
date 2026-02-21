
import { Link, Outlet } from "react-router-dom"
const Enter=()=>{
return(
    <>
<Link to={`/register`}>register</Link>
<br></br>
<Link to={`/login`}>login</Link>
<Outlet/>
    </>
)
}
export default Enter