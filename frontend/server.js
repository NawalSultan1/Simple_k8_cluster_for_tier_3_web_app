const express = require('express');
const app = express();
const axios = require('axios');
app.get('/', async (req,res)=>{
  try {
    const r = await axios.get('http://backend:3000');
    res.send('Frontend got: ' + r.data);
  } catch(e) {
    res.send('Error calling backend');
  }
});
app.listen(3000);