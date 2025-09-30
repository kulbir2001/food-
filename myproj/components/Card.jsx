import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useCart } from "./Contextreducer";
export default function Card(props) {
  let dispatch = useDispatch();
  let data = useCart();
  const priceRef = useRef();
  let options = props.options;
  
  let priceoptions = Object.keys(options);
  const [quantity, setQty] = useState(1);
  const [size, setSize] = useState("");

  const handleAddToCart = async () => {
    let food = []; 
    for (const item of data) {
      if (item.id === props.foodItem._id) {
        food = item;
        break;
      }
    }
    if ( food.length !== 0) {
      if (food.size === size) {
        await dispatch({
          type: "UPDATE",
          id: props.foodItem._id,
          price: finalPrice,
          quantity: quantity
        });
        return;
      } else if (food.size !== size) {
        await dispatch({
          type: "ADD",
          id: props.foodItem._id,
          name: props.foodItem.name,
          price: finalPrice,
          quantity: quantity,
          size: size
        });
        return;
      }
      return;
    }
    await dispatch({
      type: "ADD",
      id: props.foodItem._id,
      name: props.foodItem.name,
      price: finalPrice,
      quantity: quantity,
      size: size
    });
  };

  
  

  let finalPrice = quantity * parseInt(options[size]);
  useEffect(() => {
    setSize(priceRef.current.value);
  }, []);

  return (
    <div>
      <div>
        <div
          className="card mt-3"
          id="card"
          style={{ width: "100%", Height: "360px" }}
        >
          <img
            id="card-image"
            src={props.foodItem.img}
            alt="..."
            style={{ objectFit: "cover", height: "150px" }}
          />
          <div className="card-body">
            <h5 className="card-title">{props.foodItem.name}</h5>

            <div className="container w-100 ">
              <select
                className="m-2 h-100   rounded"
                id="option"
                style={{ flexGrow: 1 }}
                onChange={(e) => setQty(e.target.value)}
                ref={priceRef}
              >
                {Array.from(Array(6), (e, i) => {
                  return (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  );
                })}
              </select>
              <select
                className="m-2 h-100"
                id="option"
                style={{ flexGrow: 1 }}
                onChange={(e) => setSize(e.target.value)}
                ref={priceRef}
              >
                {priceoptions.map((data) => {
                  return (
                    <option key={data} value={data}>
                      {data}
                    </option>
                  );
                })}
              </select>
              <div className=" fs-5">Total Price : Rs.{finalPrice}/-</div>
            </div>
          </div>
          <hr></hr>
          <div className="d-flex justify-content-center mb-3">
            <button className="btn btn-success w-75" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

