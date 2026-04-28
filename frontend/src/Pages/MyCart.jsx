import React, { useState } from 'react'
import { useCart, useDispatch } from '../CreateContextProvider'

const MyCart = () => {
   const state = useCart()
   const dispatch = useDispatch()
   if(state.length === 0){
     return(<div className='m-5 w-100 text-center fs-3 text-white'>-------/Cart is Empty/-------</div>)
   }

    return (
    <div>
       <div className='container m-auto mt-5 table-responsive '>
          <table className='table'>
              <thead className='text-white fs-4'>
                <tr>
                   
                    <th scope='col'>Name</th> 
                    <th scope='col'>Quantity</th>
                    <th scope='col'>Option</th>
                    <th scope='col'>Amount</th>
                    <th scope='col'></th>
                </tr>
              </thead>
              <tbody className='text-white '>
                {state.map((item,index)=>(
                    <tr key={index}>
                        
                        <td>{item.name}</td>
                        <td>{item.qty}</td>
                        <td>{item.size}</td>
                        <td>{item.price}</td>
                        <td><button type='button' className='btn p-0 text-white' onClick={()=>{dispatch({ type:"REMOVE",index:{index}})}}>X</button></td>
                    </tr>
                ))}
              </tbody>
                
          </table>
          <div className='text-white'><h1>Total Price : {state.reduce((total,food)=>total+food.price,0)}</h1></div>

       </div>
    </div>
  )
}

export default MyCart
