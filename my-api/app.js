const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const { notFound, globalErrorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to the Modular REST API',
    endpoints: ['/api/v1/users', '/api/v1/products']
  });
});

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);

app.all('*', notFound);
app.use(globalErrorHandler);

module.exports = app;
