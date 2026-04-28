
import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'

import Home from './components/Home'
import SignIn from './pages/Signin'
import SignUp from './Pages/SignUp'
import Card from './Pages/Card'
import MyCart from './Pages/MyCart'
import { Cartprovider } from './CreateContextProvider'




const App = () => {
  return (
    <Cartprovider>
    <BrowserRouter>
      
       <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/signin' element={<SignIn/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/mycart' element={<MyCart/>}/>
    
          
          
        

       </Routes>
    
    
    </BrowserRouter>
    </Cartprovider>
  )
}

export default App
