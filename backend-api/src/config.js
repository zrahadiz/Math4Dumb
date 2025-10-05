const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'saerom123',
    database: 'karaoke_user'
})

db.connect(function(error){
    if(error){
        console.log("error")
        throw error
    }else{
        console.log("connection success")
    }
})

module.exports = db