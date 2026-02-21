import { useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { change, changeZero, update } from "../store/userSlice"

import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Login = () => {
    console.log("llll");
    const dispach = useDispatch()
    const [username, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [alerterror1, setAlerterror1] = useState(false)
    const [alerterror2, setAlerterror2] = useState(false)
    const [prod,setProd]=useState([])
    const mone=0
    const navigate = useNavigate()
    const login = async (e) => {
        e.preventDefault()
        try {
            await Axios.post('http://localhost:9865/api/auth/login', { username, password }).then(response => {
                localStorage.setItem("token", response.data.token);
                console.log(response.data.objUser);
                dispach(update({ name: response.data.objUser.name,roles:response.data.objUser.roles }))
                 GetMyPoduct()
                navigate('/home')
            })
        }
        catch (error) {
            if (error.response.status === 400)
                setAlerterror1(true)
             
            if (error.response.status === 401)
                setAlerterror2(true)
        }
    }
    const GetMyPoduct = async () => {
 

        try {
          const token = localStorage.getItem("token")
          const header = { 'Authorization': `Bearer ${token}` }
          
          const  product= await Axios.get('http://localhost:9865/api/bosket/get', { headers: header })
        console.log(product.data);
        setProd(product.data)
        dispach(change({amount:product.data.length}));
        console.log(product.data.length);
        //a(product.data)
        
      
        }
        catch (error) {
          console.error(error)
        }
      }

    return (

        <>
        <b><h1>כניסה</h1></b>

            <div style={{ border: "solid", height: 300, width: 400, margin: 70, marginLeft: 750 }}>
                <form onSubmit={login} style={{ margin: 70 }}>
                    <TextField label="שם משתמש" onChange={(e) => { setUserName(e.target.value) }} />
                    <br /><br />
                    <TextField label="קוד" onChange={(e) => { setPassword(e.target.value) }} type="password" />
                    <br /><br />
                    <Button variant="contained" type="submit" disabled={username === ""} style={{ background: "rgb(199,62,108)", color: "black" }}>
                        כניסה
                    </Button>
                </form>
            </div>
            {alerterror1 ? <Alert severity="error">כל השדות חובה</Alert>  : <></>}
            {alerterror2 ? <Alert severity="error" >לא קיים משתמש זה</Alert>  : <></>}
           
        </>
    )
}
export default Login