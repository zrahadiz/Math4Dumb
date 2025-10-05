const express =  require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const morgan = require('morgan')
const port = 3000
const db = require('./config')
const response = require('./format_response')
const AuthenticationRules = require('./controllers/AuthenticationRule')
const bcrypt = require('bcrypt')
const JWT = require('jsonwebtoken')
const cookie = require('cookie')

const app = express()
app.use(morgan('combined'))
app.use(bodyParser.json())
app.use(cors({origin:["http://localhost:5173", "http://127.0.0.1"], credentials: true}))


app.get('/', AuthenticationRules.tokenAuthentication, (req, res) => {
    const userID = req.user.userId

    const SQLText = `SELECT userId, username, email, createdAt  FROM users where userId = '${userID}'`;

    db.query(SQLText, (error, result) => {
        console.log(result)
        return response(200, result, "Get All Data From Profile", res)
    })
    // const SQLText = "SELECT * FROM users";
    // // const header = req.headers["x-auth-token"]
    // // const cookies = cookie.parse(req.headers.cookie)
    // // console.log(req.user.email)

    // db.query(SQLText, (error, result) => {
    //     filteredUser = result.filter(user => user.email === req.user.email)
    //     email = filteredUser[0].email
    //     return response(200, email, "Get All Data From Profile", res)
    // })
})

app.post('/register', AuthenticationRules.register, async (req, res) => {
    const { userId, createdAt, username, email, password } = req.body

    const hashPassword = await bcrypt.hash(password, 10)

    const SQLText = `INSERT INTO users VALUES('${userId}','${createdAt}','${username}','${email}', '${hashPassword}')`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "This email account is already in use ", res)
        }if(result?.affectedRows){
            return response(200, "result", "Succesfully register new user", res)
        }
    })
})

app.post('/login', (req, res) => {
    const { email, password } = req.body

    const SQLText = `SELECT * FROM users WHERE email = '${email}'` 
    db.query(SQLText, async (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Error", res)
        }
        if(!result.length){
            return response(500, "Invalid Data", "The login information is incorrect", res)
        }
        const encryptPassword = result[0].passwords
        const userId = result[0].userId

        let macthPassword = await bcrypt.compare(password, encryptPassword)

        if(!macthPassword){
            return response(500, "Invalid Data", "The login information is incorrect", res)
        }
        const payload = {
            email: email,
            userId: userId
        }
        const token = await JWT.sign(
            payload, 
            "fromis_9", 
            {
            expiresIn: '7d'
        })
        
        const serialized = cookie.serialize('token', token, {
            httpOnly: true,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7
        })
        
        console.log(serialized)

        res.setHeader('Set-Cookie', serialized)

        return response(200, userId, "Succesfully login", res)
    })
})

app.post('/change-email', AuthenticationRules.tokenAuthentication, AuthenticationRules.emailValidation, async (req, res) => {
    const newEmail = req.email.newEmail
    const userID = req.user.userId

    const SQLText = `UPDATE users SET email = '${newEmail}' WHERE userId = '${userID}'`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "This email account is already in use ", res)
        }if(result?.affectedRows){
            return response(200, "Success", "Succesfully change email", res)
        }
    })
})

app.post('/change-password', AuthenticationRules.tokenAuthentication, AuthenticationRules.passwordValidation, async (req, res) => {
    const newPassword = req.password.passBaru
    const userID = req.user.userId

    const hashPassword = await bcrypt.hash(newPassword, 10)

    const SQLText = `UPDATE users SET passwords = '${hashPassword}' WHERE userId = '${userID}'`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Can't update the passwords", res)
        }if(result?.affectedRows){
            return response(200, "Success", "Succesfully change password", res)
        }
    })
})

app.post('/change-username', AuthenticationRules.tokenAuthentication, async (req, res) => {
    const { newUsername } = req.body
    const userID = req.user.userId

    console.log(newUsername)

    const SQLText = `UPDATE users SET username = '${newUsername}' WHERE userId = '${userID}'`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Failed to save changes", res)
        }if(result?.affectedRows){
            return response(200, "Success", "Succesfully save changes", res)
        }
    })
})

app.post('/logout', async (req, res) => {

    const authHeader = cookie.parse(req.headers.cookie)
    console.log(authHeader)
    const token = authHeader.token


    const serialized = cookie.serialize('token', token, {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 0
    })

    res.setHeader('Set-Cookie', serialized)

    return response(200, "Unauthorized", "Access denied", res)
})

app.post('/bookmarks', AuthenticationRules.tokenAuthentication, async (req, res) => {
    const { bookmarksId, bookmarksTitle, bookmarksLink } = req.body
    const userID = req.user.userId

    const SQLText = `INSERT INTO bookmarks VALUES('${bookmarksId}','${userID}','${bookmarksTitle}','${bookmarksLink}')`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Query error", res)
        }if(result?.affectedRows){
            return response(200, "result", "Succesfully save new material", res)
        }
    })
})

app.get('/bookmarks', AuthenticationRules.tokenAuthentication, (req, res) => {
    const userID = req.user.userId
    const SQLText = `SELECT * FROM bookmarks WHERE userId = '${userID}'`;

    db.query(SQLText, (error, result) => {
        console.log(result)
        // filteredUser = result.filter(user => user.email === req.user.email)
        // email = filteredUser[0].email
        return response(200, result, "Get All Data From Profile", res)
    })
})

app.post('/discussion', AuthenticationRules.tokenAuthentication, async (req, res) => {
    const { discussionId, discussionGrade, discussionContent } = req.body
    const userID = req.user.userId

    const SQLText = `INSERT INTO discussion VALUES('${discussionId}','${userID}','${discussionGrade}','${discussionContent}')`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Query error", res)
        }if(result?.affectedRows){
            return response(200, "result", "Succesfully post a discussion", res)
        }
    })
})

app.get('/discussion', (req, res) => {
    const SQLText = `SELECT users.username, discussion.discussionId, discussion.discussionGrade, discussion.discussionContent FROM discussion INNER JOIN users ON discussion.userId = users.userId;`;

    db.query(SQLText, (error, result) => {
        console.log(result)
        return response(200, result, "Get All Data From Profile", res)
    })
})

app.get('/selected-discussion', (req, res) => {
    const discussionId = req.query.discussionId

    const SQLText = `SELECT users.username, discussion.discussionId, discussion.discussionGrade, discussion.discussionContent FROM discussion INNER JOIN users ON discussion.userId = users.userId WHERE discussionId = '${discussionId}';`;

    db.query(SQLText, (error, result) => {
        console.log(result)
        return response(200, result, "Get All Data From Profile", res)
    })
})

app.post('/respond', AuthenticationRules.tokenAuthentication, async (req, res) => {
    const { respondId, discussionId, createdAt, respondContent } = req.body
    const userID = req.user.userId

    const SQLText = `INSERT INTO respond VALUES('${respondId}','${discussionId}','${userID}','${createdAt}','${respondContent}')`
    db.query(SQLText, (error, result) => {
        if(error){
            return response(500, "Invalid Data", "Query error", res)
        }if(result?.affectedRows){
            return response(200, "result", "Succesfully post a discussion", res)
        }
    })
})

app.get('/selected-respond', (req, res) => {
    const discussionId = req.query.discussionId

    const SQLText = `SELECT users.username, respond.respondId, respond.createdAt, respond.respondContent FROM respond INNER JOIN users ON respond.userId = users.userId WHERE discussionId = '${discussionId}';`;

    db.query(SQLText, (error, result) => {
        console.log(result)
        return response(200, result, "Get All Data From Profile", res)
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})