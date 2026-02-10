require('dotenv').config();
console.log("Hello world! This is the backend of Chaiaurcode.");
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req, res) => {
  res.send('Hello Twitter! I am the backend of Altab.')
})
app.get('/login', (req, res) => {
  res.send('<h1>Hello Login! I am the backend of Altab.</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send('<h2>Sk Altab Hossen</h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
