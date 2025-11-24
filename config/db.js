const mssql = require('mssql')
require('dotenv').config()


const config = {
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    name : process.env.DB_NAME,
    server : process.env.DB_HOST,
    options: {
    encrypt: true,               
    trustServerCertificate: true 
  }
}
let pool 
    
const connectDB = async ()=>{
    try {
        if (pool){
            return pool
        }
        pool = await mssql.connect(config);
        return pool;
        // await mssql.connect(config)
        console.log('DB Connected')
    } catch (error) {
        console.error("DB Connection Failed",error.message)
        process.exit(1)
    }
}


module.exports = {connectDB ,mssql}