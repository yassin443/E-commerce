const express = require('express');

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const middleware = require('./middleware/middleware');


const userRouter = require('./routes/user.route');
const productRouter = require('./routes/product.route');
const authRouter =require('./routes/auth.route'); 
const orderRouter = require('./routes/order.route');

const PORT = process.env.PORT || 5000;
const app = express();
dotenv.config();
const cors = require('cors');
app.use(
    cors(
    {
        origin: '*',
    }
));
app.use(express.json());

app.use('/auth', authRouter);
app.use('/users', userRouter);
app.use('/products', productRouter);
app.use('/orders', orderRouter);


// 404 middleware 
app.use(middleware.notFound);

// error handler middleware
app.use(middleware.errorHandler);

app.get('/', (req, res) => {
    res.send("Server is running well !");
});

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("Connected to the database successfully");
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })
})
.catch((error) => {
    console.error("Error connecting to the database", error);
});
