const express = require('express')
const cors = require('cors')
const {connectDB} = require('./config/db')
const helmet = require('helmet')
const morgan = require('morgan')
const fs = require('fs')
const path = require('path')
const { generateToken } = require('./utils/jwt')
const muatalFundrouter = require('./routes/mutualFundRoutes')
const app = express()
require('dotenv').config()

const apilogger = fs.createWriteStream(path.join(__dirname,'apilogger.txt'),{flags: 'a'})

//middleware
app.use(express.json(true))
app.use(helmet())
app.use(cors())
app.use(morgan('combined', { stream : apilogger}))

//DB Conection
connectDB()

app.get('/api/getToken',(req,res)=>{
    const token = generateToken({ user: 'apiUser' });
    res.json({ token });
})
// app.use('/api',muatalFundrouter)
app.use('/api',muatalFundrouter)

const PORT = 6000 || process.env.PORT
app.listen(PORT , ()=>{
    console.log(`server is running on ${PORT}`)
})