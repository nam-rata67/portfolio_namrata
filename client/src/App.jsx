import React, {useEffect} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Admin from './pages/Admin.jsx';
import {track} from './lib/api.js';
function PageTracking(){const loc=useLocation();useEffect(()=>{if(loc.pathname==='/')track('view','/');},[loc.pathname]);return null;}
export default function App(){return <BrowserRouter><PageTracking/><Routes><Route path="/" element={<Home/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home/>}/></Routes></BrowserRouter>;}
