import { useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

const Register = () => {

    const [username, setUsername] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const [alerterror1, setAlerterror1] = useState(false)
    const [alerterror2, setAlerterror2] = useState(false)
    const [alerterror3, setAlerterror3] = useState(false)
    // const [sucsess, setSucsess] = useState(false)
    const navigate = useNavigate()
    const creatuser = async (e) => {
        e.preventDefault()
        try {

            await Axios.post('http://localhost:9865/api/auth/register', { username, password, email, phone, name }).then(res => { console.log(res, "res") })
            // setSucsess(true)
            navigate('/login')

        }
        catch (error) {
            if (error.response.status === 400)
                setAlerterror1(true)
            if (error.response.status === 409)
                setAlerterror2(true)
            else
                setAlerterror3(true)

        }
    }
    return <>
        <b><h1>הרשמה</h1></b>
        {/* {sucsess ? <Alert severity="success">נרשמת בהצלחה</Alert> : <></>} */}
        <div style={{ border: "solid", height: 500, width: 400, margin: 70, marginLeft: 750 }}>
            <form onSubmit={creatuser} style={{ margin: 70 }}>
                <TextField required onChange={(e) => { setUsername(e.target.value) }} label="שם משתמש" />
                <br /> <br />
                <TextField required onChange={(e) => { setName(e.target.value) }} label="שם" />
                <br /> <br />
                <TextField required onChange={(e) => { setEmail(e.target.value) }} label="טלפון" />
                <br /> <br />
                <TextField required type="email" onChange={(e) => { setPhone(e.target.value) }} label="כתובת מייל" />
                <br /> <br />
                <TextField required onChange={(e) => { setPassword(e.target.value) }} type="password" label="קוד" />
                <br /><br />
                <Button variant="contained" type="submit" disabled={username === ""} style={{ background: "rgb(199,62,108)", color: "black" }}>
                    הרשמה
                </Button>
            </form>
        </div>

        {alerterror1 ? <Alert severity="error">כל השדות חובה</Alert> : <></>}
        {alerterror2 ? <Alert severity="error">משתמש קיים</Alert> : <></>}
        {alerterror3 ? <Alert severity="error">ההרשמה נכשלה נסה להרשם שוב  מאוחר יותר</Alert> : <></>}

    </>

}
export default Register
