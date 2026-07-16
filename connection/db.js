let sql=require("mysql2")

require("dotenv").config();

const conn = sql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

conn.connect((err) => {
    if (err) throw err;
    console.log("Database Connected");
});

module.exports = conn;