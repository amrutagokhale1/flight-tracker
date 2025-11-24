import React from "react";
import ReactDOM from "react-dom/client"
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import {LocalizationProvider} from "@mui/x-date-pickers"
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs"

ReactDOM.createRoot(document.getElementById('root')).render(
<LocalizationProvider dateAdapter={AdapterDayjs}>
  <BrowserRouter> 

  <App /> 
  
  </BrowserRouter>
    </LocalizationProvider>
  
)
