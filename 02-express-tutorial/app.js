const express = require('express');
const app = express();
const { products } = require('./data');

app.get('/', (req, res) => {
    // send HTML for the home page
    res.send('<h1>Home Page</h1><a href="/api/products">Products</a>');
});

app.get('/api/products', (req, res) => {
    // map over products and return only selected fields
    const newProducts = products.map((product) => {
        const { id, name, image } = product;
        return { id, name, image };
    });
    // send the new array as JSON
    res.json(newProducts);
});

app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    // find the product with matching id
    const product = products.find((p) => p.id === parseInt(id));
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
    const { id: productId, name, image } = product;
    res.json({ id: productId, name, image });
});

app.get('/api/v1/query', (req, res) => {
    const { search, limit } = req.query;
    // create a shallow copy so the original products array stays unchanged
    let sortedProducts = [...products];

    if (search) {
        // filter by product name starting with the search text
        sortedProducts = sortedProducts.filter((product) => {
            return product.name.startsWith(search);
        });
    }

    if (limit) {
        // limit the result count
        sortedProducts = sortedProducts.slice(0, Number(limit));
    }

    if (sortedProducts.length < 1) {
        return res.status(200).json({ success: true, data: [] });
    }

    res.status(200).json(sortedProducts);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});