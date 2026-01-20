const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.sendFile("./views/index.html",{root:__dirname})
})

app.listen(port, () => {
  console.log("SERVER IS RUNNING - TEST");
  console.log(`http://localhost:${port}/`)
})
