
import './App.css';
import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom'
const LazyLayout = React.lazy(() => import("./common/layout"))
const LazyHome = React.lazy(() => import("./component/home"))
const LazyRegister = React.lazy(() => import("./component/register"))
const LazyLogin = React.lazy(() => import("./component/login"))
const LazyShopingbasket = React.lazy(() => import("./component/shopingBusket"))
const LazyProducts = React.lazy(() => import("./component/products"))
 const LazyUpdate = React.lazy(() => import("./component/update"))
 const LazyShop = React.lazy(() => import("./component/shop"))
 const LazyGetById = React.lazy(() => import("./component/getById"))

function App() {

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Suspense fallback="loading..."><LazyLayout /></Suspense>}>
          <Route index element={<Suspense fallback="loading..."><LazyHome /></Suspense>} />
          <Route path='home' element={<Suspense fallback="loading..."><LazyHome /></Suspense>} />
          <Route path="register" element={<Suspense fallback="loading..."><LazyRegister /></Suspense>} />
          <Route path="login" element={<Suspense fallback="loading..."><LazyLogin /></Suspense>} />
          <Route path="getById/:code" element={<Suspense fallback="loading..."><LazyGetById/></Suspense>} />
          <Route path="shopingbasket" element={<Suspense fallback="loading..."><LazyShopingbasket /></Suspense>} />
          <Route path="shop" element={<Suspense fallback="loading..."><LazyShop /></Suspense>} />
        <Route path="products" element={<Suspense fallback="loading..."><LazyProducts /></Suspense>} />
        
        <Route path="update" element={<Suspense fallback="loading..."><LazyUpdate/></Suspense>} />
   
      </Route>
    </Routes>
    </div >
  );
}

export default App;
