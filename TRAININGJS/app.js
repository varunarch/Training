const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('<h1> Hello World! </h1> ')
})

app.get('/About', (req, res) => {
  res.send('<h1> About Us! </h1> <p> About Our Institution </p>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})