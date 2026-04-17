const express = require('express');
const app = express();
const morgan = require('morgan');
const logger = require('./logger');
const authorize = require('./authorize');

//req => middleware => res
const middleware = [logger, authorize];

app.use(middleware);
app.use(morgan('tiny')); //third party middleware

app.get('/', (req, res) => {
    res.send('Home Page');
});

app.get('/about', (req, res) => {
    res.send('About Page');
}); 

app.get('/api/products', (req, res) => {
    res.send('Products Page');
});

app.get('/api/items', (req, res) => {
    console.log(req.user);
    res.send('Items Page');
});

app.listen (5000, () => {
    console.log('Server is listening on port 5000...'); 
});