const Joi = require('joi')
const response = require('../format_response')
const JWT = require('jsonwebtoken')
const cookie = require('cookie')

module.exports = {
    register (req, res, next) {
        const schema = Joi.object({
            userId: Joi.string(),
            createdAt: Joi.string(),
            username: Joi.string().alphanum().min(5).max(30).required(),
            email: Joi.string().email(),
            password: Joi.string().regex(
                new RegExp('^[a-zA-Z0-9]{8,32}$')
            ),
            passwordRepeat: Joi.string().regex(
                new RegExp('^[a-zA-Z0-9]{8,32}$')
            )
        })

        const {error, value} = schema.validate(req.body)
        const {password, passwordRepeat} = value

        if(password !== passwordRepeat){
            return response(400, "Invalid Data", "Password not same", res)
            
        }
        if(error){
            switch(error.details[0].context.key){
                case 'email':
                    return response(400, "Invalid Data", "Please provide a valid email address", res)
                case 'password':
                    return response(400, "Invalid Data", "The password provided failed to match the following rules: <br> 1. It must contain Only the following characters: lower case, upper case and numbers <br> 2. It must be at least 8 characters in length and not greater than 32", res)
                default:
                    return response(500, "Internal Error", error.details[0], res)
            }
        }else{
            next()
        }
    },

    tokenAuthentication (req, res, next) {
        
        if(!req.headers.cookie){
            return response(401, "Unauthorized", "Access denied", res)
            
        }
        
        const authHeader = cookie.parse(req.headers.cookie)
        // console.log(req.headers.cookie)
        console.log(authHeader.token)
        
        //token = if authHeader exist split it to get the token
        const token = authHeader.token 

        if(!token){
            return response(401, "Unauthorized", "Access denied", res)
        }
        JWT.verify(token, "fromis_9", (err, user) => {
            if (err){
                return response(401, "Unauthorized", "Access denied", res)
            }
            req.user = user
            // console.log(user)
            next()
        })
    },

    emailValidation (req, res, next) {
        const schema = Joi.object({
            newEmail: Joi.string().email(),
        })
        const {error, value} = schema.validate(req.body)
        if(error){
            switch(error.details[0].context.key){
                case 'newEmail':
                    return response(400, "Invalid Data", "Please provide a valid email address", res)
                default:
                    return response(500, "Internal Error", error.details[0], res)
            }
        }else{
            req.email = value
            next()
        }
    },

    passwordValidation (req, res, next) {
        const schema = Joi.object({
            passBaru:  Joi.string().regex(
                new RegExp('^[a-zA-Z0-9]{8,32}$')
            ),
            passUlang:  Joi.string().regex(
                new RegExp('^[a-zA-Z0-9]{8,32}$')
            ),
        })
        const {error, value} = schema.validate(req.body)
        const {passBaru, passUlang} = value

        if(passBaru !== passUlang){
            response(400, "Invalid Data", "Password not same", res)
            return
        }
        if(error){
            switch(error.details[0].context.key){
                case 'passBaru':
                    return response(400, "Invalid Data", "The password provided failed to match the following rules: <br> 1. It must contain Only the following characters: lower case, upper case and numbers <br> 2. It must be at least 8 characters in length and not greater than 32", res)
                default:
                    return response(500, "Internal Error", error.details[0], res)
            }
        }else{
            req.password = value
            next()
        }
    }
}