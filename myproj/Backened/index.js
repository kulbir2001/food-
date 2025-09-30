const express =require("express")
const app = express()
const port = 5001
const connectToMongo =require("./db")
app.use((req,res,next)=>{
    res.setHeader("Access-Control-Allow-Origin","http://localhost:5173"),
    res.header(
        "Access-Control-Allow-Headers",
        "Origin,X-Requested-With,Content-Type,Accept"
    );
    
    next();
    connectToMongo();
    app.get('/',(req,res)=>{
        res.send("Hello Guys")
    })
})
app.use(express.json())
app.use('/api',require("./routes/createuser"));
app.use('/api',require("./routes/displayData"));
app.use('/api',require("./routes/OrderData"));
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})