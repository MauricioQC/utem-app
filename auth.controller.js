const express = require('express')
const bcrypt = require('bcrypt')
const expressJwt = require('express-jwt')
const jwt= require('jsonwebtoken')
const Users = require('./user.model')

const validateJwt = expressJwt({secret: process.env.JWT_SECRET, algorithms: ['HS256']})

const signToken = _id => jwt.sign({_id}, process.env.JWT_SECRET)

const findAndAssignUser = async (req,res,next) => {
    try{
        const user = await Users.findById(req.user._id)
        if(!user){
            return res.status(401).end()
        }
        req.user= user
        next()


    } catch (e){
        next(e)
    }
}

const isAdmin = express.Router().use(validateJwt, findAndAssignUser, (req, res, next) => {
    if (req.user.role !== 'Adm') {
        return res.status(403).json({ message: 'Requiere rol Administrador' })
    }
    next()
})

const isAuthenticated = express.Router().use(validateJwt, findAndAssignUser)


const Auth = {
    login: async (req, res) => {
        const {body} = req
        try{
            const user= await Users.findOne({email:body.email})
            if(!user){
                return res.status(401).json({ message: 'Usuario incorrecto' });
            }else{
                const isMatch = await bcrypt.compare(body.password,user.password)
                if (isMatch){
                    const signed = signToken(user._id)
                    res.status(200).send({ token: signed, role: user.role })
                }else {
                    return res.status(401).json({ message: 'Contraseña incorrecta' });
                }
            }
        } catch(e){
            return res.status(500).json({ message: e.message });
        }
        },
    register: async (req,res) =>{
        const {body} = req
        try {
            if(!body.email || !body.password || !body.nombre || !body.role){
                return res.status(400).json({ message: 'Faltan campos obligatorios' })
            }
            const isUser = await Users.findOne({email : body.email})
            if(isUser){
                return res.status(409).json({ message: 'usuario existe' })
            }else{
                const salt = await bcrypt.genSalt()
                const hashed = await bcrypt.hash(body.password, salt)
                const user = await Users.create({email:body.email, role: body.role,nombre:body.nombre,  password:hashed, salt:salt})
                const signed = signToken(user._id)
                res.status(201).send(signed)

            }
        }catch(err){
            res.status(500).send(err.message)
        }

    },
 }


 module.exports = {Auth, isAuthenticated, isAdmin}