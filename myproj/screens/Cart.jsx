import React from 'react'
import {Delete} from '@mui/icons-material'

import { useCart, useDispatch } from '../components/Contextreducer';
export default function Cart() {
  let data = useCart();
  let dispatch = useDispatch();
  if (data.length === 0) {
    return (
      <div>
        <div className='m-5 w-100 text-center text-white fs-3'>......The Cart is Empty!.....</div>
      </div>
    )
  }

  const handleCheckOut = async () => {
    let userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("Please log in to proceed with the checkout.");
      return;
    }
  
    try {
      let response = await fetch("http://localhost:5001/api/orderData", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_data: data,
          email: userEmail,
          order_date: new Date().toDateString(),
        }),
      });
  
      const responseData = await response.json();
      console.log("Order RESPONSE", response.status, responseData);
  
      if (response.status === 200) {
        dispatch({ type: "DROP" });
        // alert("Checkout successful!");
      } else {
        alert("Failed to checkout. Please try again.");
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("An error occurred. Please try again later.");
    }
  };
  

  let totalPrice = data.reduce((total, food) => total + food.price, 0)
  return (
    <div>

      {console.log(data)}
      <div className='container m-auto mt-5 table-responsive  table-responsive-sm table-responsive-md' >
        <table  className='table table-hover' >
          <thead className=' text-success fs-4' >
            <tr>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' >#</th>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' >Name</th>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' >Quantity</th>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' >Option</th>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' >Amount</th>
              <th style={{fontFamily:"Comic Sans MS, cursive"}} scope='col' ></th>
            </tr>
          </thead>
          <tbody  >
            {data.map((food, index) => (
              <tr>
                <th scope='row'  >{index + 1}</th>
                <td  style={{color:"purple"}}>{food.name}</td>
                <td style={{color:"purple"}}>{food.quantity}</td>
                <td style={{color:"purple"}}>{food.size}</td>
                <td style={{color:"purple"}}>{food.price}</td>
                <td ><button type="button" className="btn p-0"><Delete  style={{color:"red"}} onClick={() => { dispatch({ type: "REMOVE", index: index }) }} /></button> </td></tr>
            ))}
          </tbody>
        </table>
        <div><h1 className='fs-2 text-white'>Total Price: {totalPrice}/-</h1></div>
        <div>
          <button className='btn mt-5 'style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600",backgroundColor:"burlywood",color:"white",borderRadius:"30px"}} onClick={handleCheckOut} > Check Out </button>
        </div>
      </div>



    </div>
  )
}



// import React from 'react';
// import { Delete } from '@mui/icons-material';
// import { useCart, useDispatch } from '../components/Contextreducer';

// export default function Cart() {
//   let data = useCart();
//   let dispatch = useDispatch();

//   if (data.length === 0) {
//     return (
//       <div>
//         <div className="m-5 w-100 text-center text-danger fs-3">
//           The Cart is Empty!
//         </div>
//       </div>
//     );
//   }

//   const handleCheckOut = async () => {
//     let userEmail = localStorage.getItem('userEmail');
//     let response = await fetch('http://localhost:5001/api/orderData', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         order_data: data,
//         email: userEmail,
//         order_date: new Date().toDateString(),
//       }),
//     });
//     console.log('Order RESPONSE', response.status);
//     if (response.status === 200) {
//       dispatch({ type: 'DROP' });
//     }
//   };

//   let totalPrice = data.reduce((total, food) => total + food.price, 0);

//   return (
//     <div>
//       <div className="container m-auto mt-5 table-responsive table-responsive-sm table-responsive-md">
//         <table className="table table-hover">
//           <thead className="text-success fs-4">
//             <tr>
//               <th scope="col">#</th>
//               <th scope="col">Name</th>
//               <th scope="col">Quantity</th>
//               <th scope="col">Option</th>
//               <th scope="col">Amount</th>
//               <th scope="col"></th>
//             </tr>
//           </thead>
//           <tbody>
//             {data.map((food, index) => (
//               <tr key={food.id || index}>
//                 <th scope="row">{index + 1}</th>
//                 <td>{food.name}</td>
//                 <td>{food.quantity}</td>
//                 <td>{food.size}</td>
//                 <td>{food.price}</td>
//                 <td>
//                   <button type="button" className="btn p-0">
//                     <Delete
//                       onClick={() => {
//                         dispatch({ type: 'REMOVE', index: index });
//                       }}
//                     />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         <div>
//           <h1 className="fs-2 text-white">Total Price: {totalPrice}/-</h1>
//         </div>
//         <div>
//           <button
//             className="btn bg-success mt-5"
//             onClick={handleCheckOut}
//           >
//             Check Out
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

