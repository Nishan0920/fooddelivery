import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "../CreateContextProvider";

const Card = (props) => {
  const dispatch = useDispatch()
  const [qty,setQty] = useState(1)
  const [size,setSize] = useState(props.price[0].size)
  const selectOption = props.price.find(obj=>obj.size=== size)
  const unitPrice = selectOption ?selectOption.price :0;
  const finalPrice = qty * unitPrice
  const handleAddToCart = async ()=>{
    await dispatch({
       type : "ADD",
       id : props.foodItem._id,
       name: props.foodItem.name,
       price : finalPrice ,
       qty : qty,
       size : size
    })
  }
  return (
    <div>
      <div style={{ marginLeft: "15px" }}>
        <div
          className="card mx-10"
          style={{ width: "20rem", marginTop: "20px" }}
        >
          <img
            className="card-img-top"
            src={props.foodItem.img}
            alt="Card image cap"
            style={{ height: "250px", objectFit: "fill" }}
          />
          <div className="card-body">
            <h5 className="card-title ">{props.foodItem.name}</h5>
           <div className="d-flex justify-content-around">
            <div>
              <select className="small-select" onChange={(e)=>setQty(parseInt(e.target.value))}>
                {Array.from({ length: 5 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <select className="small-select" value={size} onChange={(e)=>e.target.value}>
                 {props.price.map((item)=>(
                   <option key={item.size} value={item.size}>{item.size}</option>
                 ))}
              </select>
            </div>
            </div>
             <button className="btn btn-success ms-2" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
