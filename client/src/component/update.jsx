import { useState } from "react"
import Axios from "axios"
import { useLocation, useNavigate } from "react-router-dom"
import Alert from '@mui/material/Alert';


import Button from '@mui/material/Button';

import AddIcon from '@mui/icons-material/Add';



import TextField from '@mui/material/TextField';


const Update = () => {
const product=useLocation().state;
    const [code, setCode] = useState(product?product.code:"")
    const [name, setName] = useState(product?product.name:"")
    const [size, setSize] = useState(product?product.size:"")
    const [price, setPrice] = useState(product?product.price:"")
    const [image, setImage] = useState(product?product.image:"")

    const [alerterror1, setAlerterror1] = useState(false)
    const [alerterror2, setAlerterror2] = useState(false)


    const navigate = useNavigate()

    const creatproduct = async (e) => {
        e.preventDefault()
        try {
            const token=localStorage.getItem("token")
            const header={'Authorization': `Bearer ${token}`}
            if(!token)//אם לא נכנסת
            {
              return  alert("you can not delete,pleas login")
            }
            await Axios.post('http://localhost:9865/api/product/create', { code, name, price, size, image },{ headers:header})
        navigate('/products')
           
        }
        catch (error) {
            console.error(error)
            if (error.response.status === 400)
            setAlerterror1(true)
        if (error.response.status === 409)
            setAlerterror2(true)
        }

    }




    const updateproduct = async (e) => {
        e.preventDefault()
        const token=localStorage.getItem("token")
        const header={'authorization': `Bearer ${token}`}
        if(!token)
        alert("You cant")
    else{
        try {

            await Axios.put(`http://localhost:9865/api/product/update/${code}`, {name, price, size, image},{
                headers:header,
             }).then(res => { console.log(res, "res") })
            navigate('/products')
        }
        catch (error) {
            console.error(error)
        }

    }

    }



    return (<>


<div style={{ border: "solid", borderColor: "rgb(199, 62, 108)", width: "43vh", height: "55vh", marginTop: 160,marginLeft:730}}>
          <h2> {product?"עדכן" :"הוסף" } </h2>
          <form onSubmit={product?updateproduct:creatproduct}>
          {product?<></>:<TextField label="קוד" value={code} style={{ color: "black", borderColor: "rgb(199, 62, 108)", marginTop: "1vh" }} onChange={(e) => { setCode(e.target.value) }} />}
          <br /><br />
          <TextField label="שם" value={name} onChange={(e) => { setName(e.target.value) }} />
          <br /><br />
          <TextField label="מידה" value={size} onChange={(e) => { setSize(e.target.value) }} />
          <br /><br />
          <TextField label="מחיר" value={price} onChange={(e) => { setPrice(e.target.value) }} />
          <br /><br />
          <TextField label="תמונה"  value={image} style={{ borderColor: "black", color: "" }} onChange={(e) => { setImage(e.target.value) }} />
          <br /> <br />
          <Button variant="outlined" startIcon={<AddIcon />} style={{ borderColor: "rgb(199, 62, 108)", color: "black" }} type="submit">אישור</Button>
          </form>
        </div>
        {alerterror1 ? <Alert severity="error">כל השדות חובה</Alert> : <></>}
        {alerterror2 ? <Alert severity="error">מוצר קיים</Alert> : <></>}
    </>)

}
export default Update