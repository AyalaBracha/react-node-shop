import { Outlet, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"

import * as React from 'react';
import Box from '@mui/material/Box';


import AppBar from '@mui/material/AppBar';


import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useDispatch } from "react-redux"
import { changeZero, update } from "../store/userSlice"


import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import DialogTitle from '@mui/material/DialogTitle';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

const Layout = () => {
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate()
  const dispach = useDispatch()
  const state = useSelector((x) => x.userSlice)

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const Exit = () => {

    localStorage.removeItem("token")
    dispach(update({ name: "" }))
    dispach(changeZero())
    navigate("/home")
    handleClose()
  }



  return <div className="homePage">
    <header>

      <Box>
        <AppBar component="nav" style={{ backgroundColor: "black", height: "8vh", direction: "rtl" }}>

          <div style={{ backgroundColor: "rgb(199, 62, 108)", width: "100vw", height: "40vh" }}></div>
          <Toolbar >
            
          {state.name?<Button  style={{ width: "20vw", fontSize: "1.3rem", color: "white", border: "10px" }}> שלום {state.name} </Button>:<></>}
          <Button onClick={() => navigate('/')} style={{ width: "25vw", fontSize: "1.3rem", color: "white", border: "10px" }}>דף הבית</Button>
          <Button onClick={() => navigate('/shop')} style={{ width: "25vw", fontSize: "1.3rem", color: "white", border: "10px" }}> חנות</Button>
          {state.roles==="Admin"&&<Button onClick={() => navigate('/products')} style={{ width: "30vw", fontSize: "1.3rem", color: "white" }}>ניהול מוצרים</Button>}
          <Button onClick={() => navigate('/login')} style={{ width: "25vw", fontSize: "1.3rem", color: "white" }}>כניסה</Button>
          <Button onClick={() => navigate('/register')} style={{ width: "25vw", fontSize: "1.3rem", color:"white" }}>הרשמה</Button>
          {state.name?<Button onClick={() => navigate('/shopingbasket')} style={{ width: "20vw", fontSize: "1.3rem", color: "white" }}>הסל שלי</Button>:<></>}
            {/* <Button onClick={() => navigate('/')} style={{ width: "15vw", fontSize: "1.6rem", color: "white", border: "10px" }}>דף הבית</Button>
            <Button onClick={() => navigate('/login')} style={{ width: "15vw", fontSize: "1.6rem", color: "white" }}>כניסה</Button>
            <Button onClick={() => navigate('/register')} style={{ width: "10vw", fontSize: "1.6rem", color: "white" }}>הרשמה</Button>
            {state.name ? <Button onClick={() => navigate('/shopingbasket')} style={{ width: "15vw", fontSize: "1.6rem", color: "white" }}>הסל שלי</Button> : <></>} */}
            {state.name ? <Button onClick={handleClickOpen} style={{ width: "10vw", fontSize: "1.3rem", color: "white", border: "10px" }}>יציאה</Button> : <></>}
            {/* {state.name ? <Button style={{ width: "30vw", fontSize: "1.6rem", color: "white", border: "10px" }}> שלום {state.name} </Button> : <></>}
            {state.roles === "Admin" ? <Button onClick={() => navigate('/products')} style={{ width: "20vw", fontSize: "1.6rem", color: "white" }}>ניהול מוצרים</Button> : <></>} */}

            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
            >
              <div style={{ paddingRight: "45vw", color: "#40b5c9" }}>
              </div>
            </Typography>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Button sx={{ color: '#fff' }}>
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
        <nav>
          <Drawer
            variant="temporary"
          >
          </Drawer>
        </nav>
        <Box component="main" sx={{ p: 3 }}>
          <Toolbar />
        </Box>
      </Box>
    </header>

    <Outlet />

    <React.Fragment>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {"??אתה בטוח שאתה רוצה לצאת"}
        </DialogTitle>
        <DialogContent>

        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={Exit}>
            כן
          </Button>
          <Button onClick={handleClose} autoFocus>
            לא
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>

  </div>
}
export default Layout


