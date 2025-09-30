
const express = require("express");
const router = express.Router();
const Order = require("../models/orders");

router.post("/orderData", async (req, res) => {
  const { email, order_date, order_data } = req.body;

  // Validate email
  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  // Validate order_data
  if (!Array.isArray(order_data)) {
    return res.status(400).json({ error: "Invalid order_data format" });
  }

  // Add order_date to order_data
  order_data.splice(0, 0, { Order_date: order_date });

  try {
    // Check if the email already exists
    const existingOrder = await Order.findOne({ email });

    if (!existingOrder) {
      // Create a new order
      await Order.create({
        email,
        order_data: [order_data],
      });
      return res.status(200).json({ message: "Order created successfully" });
    } else {
      // Update existing order
      await Order.findOneAndUpdate(
        { email },
        { $push: { order_data: order_data } }
      );
      return res.status(200).json({ message: "Order updated successfully" });
    }
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error", message: error.message });
  }
});

router.post('/myorderData',async(req,res)=>{
    try{
        let myData = await Order.findOne({'email':req.body.email})
        res.json({orderData:myData})
    }catch(error){
        console.error("Server Error",error.message);
    }
})

module.exports = router;
