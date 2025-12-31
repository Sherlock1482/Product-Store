import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import productRoutes from './routes/product.route.js';
import path from 'path';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

app.use(cors());
app.use(express.json());//middleware to parse JSON bodies

if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, 'frontend/dist')));

    app.get(/^\/(?!api).*/, (req, res) => { //any route not handled by API will be served the frontend
        res.sendFile(path.resolve(__dirname, 'frontend/dist', 'index.html'));
    });
}

app.use("/api/products", productRoutes);


app.listen(PORT, () => {
    connectDB();
  console.log(`Server is running on port ${PORT}`);
});