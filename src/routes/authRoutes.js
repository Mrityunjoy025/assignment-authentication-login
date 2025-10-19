import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()

router.post('/register', (req, res) => {
    const { username, password } = req.body
    // save the username and an irreversibly encrypted password
    
    //encrypt the password
    const hashedPassword = bcrypt.hashSync(password, 8)
   
    //save the new ser and hashed password in the db
    try{
        const insertUser = db.prepare(`INSERT INTO users(username, password) VALUES(?, ?)`)
        const result = insertUser.run(username, hashedPassword)
        //create a token 
        const token = jwt.sign({id: result.lastInsertRowid }, process.env.JWT_SECRET,{expiresIn : '24h'})
         res.json({ token })
        } catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }

})

router.post('/login', (req, res) => {
    // we get their email, and we look upthe password associated with that email in the codebase.
    //But we get back and see it's encrypted , which means that we cannot compare it to the one the user just used to login.
    //So what we can do , is again , one way encrypt the password of the user just entered and check it with the previous encrytion.
       const { username, password } = req.body
    try {
          const getUser = db.prepare('SELECT * FROM users WHERE username = ?')
          const user = getUser.get(username)
          // If we cannot find a user assiciated with that username, return out from the function.
          if(!user){ return res.status(404).send({message: "User not found!"}) }

          const passwordIsValid = bcrypt.compareSync(password, user.password)
          
          //If the password does not match , return out of the function.
          if(!passwordIsValid) {return res.status(401).send({message: "Invalid password or username!"})}
           console.log(user)
          //Then we have a succesful authentication
          const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
          res.json({ token })
    } catch (err) {
        console.log(err.message)
        res.sendStatus(503)
    }
    
})

export default router































