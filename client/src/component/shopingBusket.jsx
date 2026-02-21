import  Axios  from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from "react-redux";
import {  changeMin } from "../store/userSlice";

const ShopingBusket=()=>{
    const [prod,setProd]=useState([])
    const [mony,setMony]=useState(0)
    const state=useSelector((x)=>x.userSlice)
  const dispach = useDispatch()

    const navigate = useNavigate()
    const Img = styled('img')({
        margin: 'auto',
        display: 'block',
        maxWidth: '100%',
        maxHeight: '100%',
      });
      
    const getMyPoduct = async () => {
 

        try {
          const token = localStorage.getItem("token")
          const header = { 'Authorization': `Bearer ${token}` }
          if (!token)//אם לא נכנסת
          {
             alert("you can not get,pleas login")
             navigate("/login")
          }
        const product=  await Axios.get('http://localhost:9865/api/bosket/get', { headers: header })
        console.log(product.data);
    setProd(product.data)
        }
        catch (error) {
          console.error(error)
        }
      }
useEffect(()=>{getMyPoduct()},[])
const Delete = async(id) => {//מחקת מוצר
    const token=localStorage.getItem("token")
    const header={'authorization': `Bearer ${token}`}
    if(!token){
    alert("You cant")
    
    }
else{
        try {

         await Axios.delete(`http://localhost:9865/api/bosket/delete/${id}`,{
               headers:header,
            }).then(res => { console.log(res, "res");getMyPoduct() })
            dispach(changeMin());
        }
        catch (error) {
            console.error(error)
        }
    

}}
return (
    <>
    <h1>הסל של:{state.name}</h1>
    <h1>סה"כ: {state.amount} מוצרים </h1>
 {prod.map((p,index)=>{
     return(
      <div key={index}>
    <Paper
      sx={{
        p: 2,
        margin: 'auto',
        maxWidth: 500,
        flexGrow: 1,
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
      }}
    >
      <Grid container spacing={2}border={"solid "}borderColor={" rgb(199, 62, 108)"}padding={2}>
        <Grid item >
          <ButtonBase sx={{ width: 128, height: 128 }}>
            <Img alt="complex" src={`/${p.productId.image}`} />
          </ButtonBase>
        </Grid>
        <Grid item xs={12} sm container >
          <Grid item xs container direction="column" spacing={2}>
            <Grid item xs>
              <Typography gutterBottom variant="subtitle1" component="div">
                שם:{p.productId.name}
              </Typography>
              <Typography variant="body2" gutterBottom>
               {p.productId.size}:מידה 
              </Typography>
              <Typography gutterBottom variant="subtitle1" component="div">
                מחיר:{p.productId.price}$
              </Typography>
            </Grid>
            <Grid item>
            <Button variant="outlined" startIcon={<DeleteIcon/>} style={{ color: "black", borderColor: "rgb(199, 62, 108)" }} onClick={() => { {Delete(p._id)} }}>מחק</Button>
            </Grid>
          </Grid>
          
        </Grid>
      </Grid>
    </Paper></div>)})}
    </>)
    }
   

export default ShopingBusket