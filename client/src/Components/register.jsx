import { useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"

const Register = () => {

    const [username, setUsername] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const creatuser = async (e) => {
        e.preventDefault()
        try {

            await Axios.post('http://localhost:9865/api/auth/register', { username, password, email, phone, name }).then(res => { console.log(res, "res") })
            navigate('/login')
        }
        catch (error) {
            console.error(error)
        }



    }



    return <>

        <form onSubmit={creatuser}>
            <input onChange={(e) => { setName(e.target.value) }} type="text" placeholder="userName" />
            <input onChange={(e) => { setUsername(e.target.value) }} type="text" placeholder="name" />
            <input onChange={(e) => { setEmail(e.target.value) }} type="text" placeholder="phone" />
            <input onChange={(e) => { setPhone(e.target.value) }} type="text" placeholder="email" />
            <input onChange={(e) => { setPassword(e.target.value) }} type="text" placeholder="password" />
            <button type="submit" disabled={username === ""}>register</button>
        </form>
    </>

}
export default Register