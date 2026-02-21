import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"


//ספרית עיצוב
import * as React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AddShoppingCartSharpIcon from '@mui/icons-material/AddShoppingCartSharp';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from "react-redux";
import { change } from "../store/userSlice";

const Shop = () => {
  const [products, setProducts] = useState([])
  const dispach = useDispatch()
  useEffect(() => {
    gettAll()
  },
    [])
  const navigate = useNavigate()
  const state=useSelector((x)=>x.userSlice)
  const gettAll = async () => {//.קבלה והצגת כל המוצרים
    try {
      const product = await Axios.get('http://localhost:9865/api/product/get')
      console.log(product.data);
      setProducts(product.data)
    }
    catch (error) {
      console.error(error)
    }
}
  const addToBusket = async (id) => {
    console.log(id)
    try {
      const token = localStorage.getItem("token")
      const header = { 'Authorization': `Bearer ${token}` }
      if (!token)//אם לא נכנסת
      {
        return alert("you can not delete,pleas login")
      }
      await Axios.post('http://localhost:9865/api/bosket/buy', { productId: id }, { headers: header })
      dispach(change({amount:1}))
    }
    catch (error) {
      console.error(error)
    }
  }
  return (
    <>
    <body>
      <h1> חנות </h1>
      
   
    <div style={{display:"grid",gridTemplateColumns:'1fr 1fr 1fr 1fr',paddingLeft:'7vw',paddingRight:'5vw',}}>
     {products.map((item,index) => {

       return (
    <Card sx={{ maxWidth: 345 }} style={{  border:"solid", marginTop:'3vw' }} key={index} >
      <CardMedia
      onClick={() => { navigate(`/getById/${item.code}`) }}
        component="img"
        height="350"
        image={`/${item.image}`}
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
       <b>שם מוצר:</b>{item.name}
        <br />
        <b>מחיר: $</b>{item.price} 
        </Typography>
      </CardContent >
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites"  sx={{ color:"black"}}  onClick={() => { navigate(`/getById/${item.code}`) }}>
        <AddIcon />
        </IconButton>
        <IconButton aria-label="add to favorites"  sx={{ color:"rgb(199, 62, 108)"}}  >
          <div>{state.amount}</div>
        </IconButton>
        {state.name?<IconButton aria-label="share" sx={{ color:"pink"}}  onClick={()=>{addToBusket(item._id)}}>
        <AddShoppingCartSharpIcon />
        </IconButton>:<></> }
        
      </CardActions>
    </Card>
       )
     }
    
  )}
  </div>
  </body>
 </>)









  
}
export default Shop