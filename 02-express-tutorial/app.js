const express = require('express');
const app = express();
let { people } = require('./data');

//static assests
app.use(express.static('./methods-public'));

//parse form data
app.use(express.urlencoded({ extended: false }));

//parse json
app.use(express.json());    


app.get('/api/people', (req, res) => { 
    res.status(200).json({ success: true, data: people });
});

app.post('/api/people', (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ success: false, msg: 'Please provide name value' });  
    }
    res.status(201).json({ success: true, person: name });
});

app.post('/login', (req, res) => {
    const name = req.body.name;
    if (!name) {
        return res.status(400).json({ success: false, msg: 'Please provide name value' });      
    }
    if (name) {    
        return res.status(200).send(`Welcome ${name}`);
    }
    console.log(req.body);
    res.send('Post Login');
});

app.post('/api/people', (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ success: false, msg: 'Please provide name value' });
    }   
})

app.listen(5000, () => {
  console.log('Server is running on port 5000');
}); 