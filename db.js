const mysql = require("mysql2");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "", 
    database: "mosa_gifs"
});

module.exports = db.promise();
