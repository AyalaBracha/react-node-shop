import Axios from "axios"
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom"


import KeyboardReturnIcon from '@mui/icons-material/KeyboardReturn';
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AddShoppingCartSharpIcon from '@mui/icons-material/AddShoppingCartSharp';
import { useDispatch, useSelector } from "react-redux";
import { change } from "../store/userSlice";



const GetById = () => {
  const navigate = useNavigate()
  const state=useSelector((x)=>x.userSlice)
  console.log(state.name);
  const code = useParams().code
  const [product, setProduct] = useState([])
  const dispach = useDispatch()
  const getById = async () => {//.קבלה והצגת כל המוצרים
    try {

      const prod = await Axios.get(`http://localhost:9865/api/product/get/${code}`)
      setProduct(prod.data)

    }
    catch (error) {
      console.error(error)
    }

  }
  useEffect(() => {
    getById()
  },[])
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
    <div>
      <Card sx={{ display: 'flex', height: '83vh', marginTop: '4vh', border: "solid", width:1100, marginLeft: 50}}>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ flex: '1 0 auto' }}>
            <Typography component="div" variant="h5">
              <b>שם מוצר:</b> {product.name}
            </Typography>
            <Typography variant="h5" color="text.secondary" component="div" >
             {product.size} <b style={{ color: 'black' }}>:מידה </b> 
            </Typography>
            <Typography variant="h5" color="text.secondary" component="div">
              <b style={{ color: 'black' }}>מחיר: </b>$ {product.price} 
            </Typography>
          </CardContent>
          <div style={{display:"flex"}}>
          <IconButton aria-label="add to favorites" sx={{ color: "rgb(199, 62, 108)", height:'10vh' ,width:'10vh',fontSize:'10vh'}} onClick={() => { navigate('/shop') }}>
            <KeyboardReturnIcon />
          </IconButton>
          {state.name?
          <IconButton  aria-label="share" sx={{ color: "pink", height:'10vh' ,width:'10vh'}} onClick={()=>{addToBusket(product._id)}}  >
            <AddShoppingCartSharpIcon />
          </IconButton>:<></>}
          {state.name?<IconButton aria-label="add to favorites"  sx={{ color:"rgb(199, 62, 108)"}}  >
          <div>{state.amount}</div>
        </IconButton>:<></>}
          </div>
        </Box>
        <CardMedia
          component="img"
          sx={{ marginLeft: 10 }}
          image={`/${product.image}`}
          alt="Live from space album cover"
        />
      </Card>
    </div>
  );
}
export default GetById
