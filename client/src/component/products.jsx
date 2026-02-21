import { useEffect, useState } from "react"
import Axios from "axios"
import {  useNavigate } from "react-router-dom"


import * as React from 'react';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';




import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import CreateIcon from '@mui/icons-material/Create';
import AddIcon from '@mui/icons-material/Add';




const Product = () => {
  const [products, setProducts] = useState([])
  const [t, setT] = useState(false)
  
  const navigate = useNavigate()

  const gettAll = async (e) => {//.קבלה והצגת כל המוצרים
    try {
      const product = await Axios.get('http://localhost:9865/api/product/get')
      console.log(product.data);
      setProducts(product.data)
    }
    catch (error) {
      console.error(error)
    }

  }
  useEffect(() => {
    gettAll()
  }, [t])

  const Delete = async (id) => {//מחקת מוצר
    const token = localStorage.getItem("token")
    const header = { 'authorization': `Bearer ${token}` }
    if (!token)
      alert("You cant")
    else {
      try {

        await Axios.delete(`http://localhost:9865/api/product/delete/${id}`, {
          headers: header,
        }) 
        gettAll()
        const r=!t
        setT(r)
      }
      catch (error) {
        console.error(error)
      }


    }
  }
  

  //ספרית עיצוב
  const Img = styled('img')({
    margin: 'auto',
    display: 'block',
    maxWidth: '100%',
    maxHeight: '100%',
  });


  return (
    <>
     <b><h1>ניהול מוצרים</h1></b>
     <Button variant="contained" startIcon={<AddIcon /> } style={{ marginLeft: '3vh', color: "black", borderColor: "rgb(199, 62, 108)", backgroundColor: 'rgb(199, 62, 108)' }} onClick={() => { navigate('/update') }}>הוסף מוצר</Button>
   
      <div style={{ marginTop: '6vh', marginLeft: 100 }}>

        {products && products.map((item, index) => {
          return (
           <div key={index}>
            <Paper 
              sx={{
                p: 2,
                marginTop: "5vh",
                margin: 'auto',
                maxWidth: 500,
                flexGrow: 1,
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
              }}
            >
              
              <Grid container spacing={2} paddingTop={'20hv'}>
                <Grid item>

                  {<Img alt="complex" src={`/${item.image}`} sx={{ width: 128, height: 128 }} />}

                </Grid>
                <Grid item xs={12} sm container>
                  <Grid item xs container direction="column" spacing={2}>
                    <Grid item xs>
                      <Typography gutterBottom variant="subtitle1" component="div">
                        שם:{item.name}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                       {item.size}: מידה
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        קוד:{item.code}
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Button variant="outlined" startIcon={<DeleteIcon />} style={{ color: "black", borderColor: "rgb(199, 62, 108)" }} onClick={() => { Delete(item._id) }}>מחק</Button>
                      <Button variant="contained" startIcon={<CreateIcon />} style={{ marginLeft: '3vh', color: "black", borderColor: "rgb(199, 62, 108)", backgroundColor: 'rgb(199, 62, 108)' }} onClick={() => { navigate('/update', { state: item }) }}>עדכן</Button>
                    </Grid>
                  </Grid>
                  <Grid item>
                    <Typography variant="subtitle1" component="div">
                      מחיר: {item.price}$
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            </Paper>
            </div>
          )
        })}
      </div>
    

    {/* </div> */}
    </>
  )
}
export default Product






