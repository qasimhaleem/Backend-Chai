import express from 'express' 

const app  = express();
const port = process.env.PORT || 3000;

app.use(express.static('dist'))
// app.get('/', (req, res) => {
//     res.send("server is ready")
// })
app.get('/api/records', (req, res) => {
const records = [
    {
        id: 1,
        name: 'qasim',
        gpa: 3.78,
    },
    {
        id: 2,
        name: 'hamza',
        gpa: 3.80,
    },
    {
        id: 3,
        name: 'waqas',
        gpa: 3.79,
    },
    {
        id: 4,
        name: 'adeel',
        gpa: 3.83,
    }
]    
 res.send(records)
})

app.listen(port, () => {
    console.log(`app listening on port ${port}`)
})