const {connectDB, mssql} = require("../config/db");


exports.getallMtf= async(req,res)=>{
    // console.log(req)
    try {
         const {nseSymbol} = req.params;
         const pool = await connectDB();
        //  const result = await pool.request().query("select * from [Landing_pages].[dbo].[VW_Approved_scrip_LTP]");
         const result = await pool.request().input("nseSymbol",mssql.VarChar,nseSymbol).query(`select * from [Landing_pages].[dbo].[VW_Approved_scrip_LTP]
       where [NSE SYMBOL] = @nseSymbol`)
         res.json({ success: true, msg: "All Mtf approved list with LTP", data: result.recordset });
    } catch (error) {
        console.error("❌ Query Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
}