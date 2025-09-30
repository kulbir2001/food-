
const mongoose = require('mongoose');
const mongoURI = "mongodb+srv://kulbirsinghvicky786:2Cm8yyC6MFpcs3lV@foodx.fphwm.mongodb.net/Foodx?retryWrites=true&w=majority&appName=Foodx";

const connectToMongo = async () => {
  try {
    mongoose.set('strictQuery', false); 
    // Remove deprecated options
    await mongoose.connect(mongoURI);

    console.log('Connected Successfully');
    
    // Use raw MongoDB collection if you need it
    const db = mongoose.connection.db;
    const fetchedData = db.collection('Food_items');
    // console.log(fetchedData);
    const data = await fetchedData.find({}).toArray();
    const categoryData = db.collection('Food_category');
    // console.log(fetchedData);
    const data1 = await categoryData.find({}).toArray();
    global.Food_items = data;
    global.Food_category = data1;
    // console.log(global.Food_items); // Logs the fetched data
  } catch (error) {
    console.log('Error connecting to MongoDB:', error);
    process.exit(1); // Exit on error
  }
};

module.exports = connectToMongo;



// const mongoose = require('mongoose');
// const mongoURI = "mongodb+srv://kulbirsinghvicky786:2Cm8yyC6MFpcs3lV@foodx.fphwm.mongodb.net/Foodx?retryWrites=true&w=majority&appName=Foodx";

// const connectToMongo = async () => {
//   try {
//     mongoose.set('strictQuery', false); // Adjust if necessary for Mongoose 7.x
//     await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
//     console.log('Connected Successfully');

//     // Fetch data from the collection
//     const db = mongoose.connection.db;
//     const fetchedData = db.collection('Food_items');

//     try {
//       const data = await fetchedData.find({}).toArray();
//       console.log('Fetched Data:', data); // Logs the fetched data
//     } catch (fetchError) {
//       console.error('Error fetching data:', fetchError);
//     }
    
//   } catch (error) {
//     console.error('Error connecting to MongoDB:', error);
//     process.exit(1); // Exit on error
//   }
// };

// module.exports = connectToMongo;

