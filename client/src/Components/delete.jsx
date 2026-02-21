import { useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"

const Delete = () => {

    const [code, setCode] = useState("")
   
    const navigate = useNavigate()
    const creatproduct = async (e) => {
        e.preventDefault()
        try {

            await Axios.delete(`http://localhost:9865/api/product/delete/${code}`).then(res => { console.log(res, "res") })
            navigate('/login')
        }
        catch (error) {
            console.error(error)
        }



    }



    return <>

        <form onSubmit={creatproduct}>
            <input onChange={(e) => { setCode(e.target.value) }} type="text" placeholder="code" />
           
            <button type="submit" disabled={code === ""}>delete</button>
        </form>
    </>

}
export default Delete