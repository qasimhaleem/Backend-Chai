require('dotenv').config()

const express = require('express')
const app = express()
const port = 4500

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/github', (req, res) => {
    res.send('mrqasimhaleem')
})
app.get('/login', (req, res) => {
    res.send('<a>hello this is my first program in bacend</a>')
})
app.get('/')
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})