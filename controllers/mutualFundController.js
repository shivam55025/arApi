const {connectDB, mssql} = require("../config/db");

exports.getmainMutalfundAmc = async (req, res) => {
  try {
    const pool = await connectDB();
    const result = await pool.request().query("select * from [Landing_pages].[dbo].[MF_Main_page]");

    res.json({ success: true, msg: "All amc data fetched successfully", data: result.recordset });
  } catch (error) {
    console.error("❌ Query Error:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.getallMFfundType = async(req,res)=>{
  
  try {
    
    const pool = await connectDB();
    
    const result = await pool.request().query("select * from [Landing_pages].[dbo].[vw_assset_class_category]")
    res.json({ success: true, data: result.recordset });
  } catch (error) {
     console.error("❌ Query Error:", error.message);
     res.status(500).json({ success: false, message: "Server Error" });
  }
}

exports.getSingleSchemeDetail = async(req,res)=>{

  try {
  
    const {schemeName} = req.params
    console.log('schema',schemeName)
    // res.send(schemName)
    const pool = await connectDB()
    const result = await pool.request().input("schemeName",mssql.VarChar,schemeName).query(`select TOP 5 * from [Landing_pages].[dbo].[vw_scheme_unified]
       where scheme_name = @schemeName`)
    res.json({success :true , data : result.recordset})
  } catch (error) {
    console.error("❌ Query Error:", error.message);
     res.status(500).json({ success: false, message: "Server Error" });
  }
}

exports.getSingleAssetType = async (req,res)=>{
  try {
    const { assetName } = req.params
    console.log('assetName', assetName)
    const pool = await connectDB()
    const result = await pool.request().input("assetName",mssql.VarChar, assetName).query(`SELECT * FROM [Landing_pages].[dbo].[asset_subpage]
        WHERE asset_type_display = @assetName
`)
    res.json({success:true, data : result.recordset})
  } catch (error) {
    console.error("❌ Query Error:", error.message);
     res.status(500).json({ success: false, message: "Server Error" });
  }
}