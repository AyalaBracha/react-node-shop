import { useState } from "react"
import Axios from "axios"
import { json, useNavigate } from "react-router-dom"


const Login = () => {
    const [username, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const login = async (e) => {
        e.preventDefault()
        try {
            await Axios.post('http://localhost:9865/api/auth/login', { username, password }).then(response => {
                localStorage.setItem("token", JSON.stringify(response.data))
                navigate('/home')
            })            
        }
        catch (error) {
            console.error(error)
        }
    }


    return (
        <>
            <form onSubmit={login}>

                <input onChange={(e) => { setUserName(e.target.value) }} type="text" placeholder="name" />

                <input onChange={(e) => { setPassword(e.target.value) }} type="text" placeholder="password" />
                <button type="submit">Login</button>
            </form>
        </>
    )
}
export default Login