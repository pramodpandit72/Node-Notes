import express from 'express';
import userRoutes from './routes/user.js';
import productRouters from './routes/products.js';

const app = express(); 

app.use('/user', userRoutes);
app.use('/products', productRouters);

// app.listen(3000, () => {
//     console.log("Server is running");
    
// })