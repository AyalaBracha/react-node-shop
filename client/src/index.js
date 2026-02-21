import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';


import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit';

import userSlice from "./store/userSlice"
import { BrowserRouter } from 'react-router-dom';
const root = ReactDOM.createRoot(document.getElementById('root'));
const myStore = configureStore({
  reducer: {
    userSlice
  }
})
root.render(
  <Provider store={myStore}>
    
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
 


);
reportWebVitals();
