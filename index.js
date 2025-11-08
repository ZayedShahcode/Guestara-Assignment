const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./db');

dotenv.config();

app.use(express.json());
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    optionsSuccessStatus: 200,
    AllowHeaders: ['Content-Type', 'Authorization'],
    AllowCredentials: true,
    AllowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}

const cors = require('cors');
app.use(cors(corsOptions));

// Import routes
const categoryRoutes = require('./routes/CategoryRoutes');
const subCategoryRoutes = require('./routes/SubCategoryRoutes');
const itemRoutes = require('./routes/ItemRoutes');

// Use routes
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/items', itemRoutes);

app.get('/',(req,res)=>{
    res.send('Menu Management API');
})


app.listen(process.env.PORT || 5000, async () => {
    try{
        await connectDB();
    }
    catch(err){
        console.error("Database connection failed", err);
        process.exit(1);
    }
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
});