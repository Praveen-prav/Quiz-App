import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv, { configDotenv } from 'dotenv'
import User from './models/users.js'
import Quiz from './models/quizes.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())


mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('Database is connected')
}).catch((err)=> {
    console.log(err)
})

app.get('/all-users/', async (req,res) => {
    const allUsers = await User.find()
    res.status(201).send(allUsers)

})

app.get('/get-user/:userName', async (req,res) => {
    const {userName} = req.params
    try{
        const userData = await User.findOne({userName})
        res.status(201).json(userData)
    }
    catch(err) {
        res.status(400).json({message: "unable to get user data"})
    }
})

app.get('/all-quizes', async (req,res) => {
    const allQuizes = await Quiz.find()
    res.status(201).send(allQuizes)
})

app.post('/user-login', async (req,res) => {
    const {userName, psswd} = req.body
    const un = await User.findOne({userName})

    if(!un){
        return res.status(400).json({message: false})
    }
    if(un.psswd === psswd){
        res.status(201).json({message : true})
    }
    else{
        res.status(400).json({message : false})
    }
})

app.post('/create-user', async (req, res) => {
    const {userName, psswd, email} = req.body
    const isExists = await User.findOne({userName})

    if(isExists){
        return res.status(302).json({message: 'user already exists'})
    }
    const allQuizes = await Quiz.find()
    const newUser = new User({userName, psswd, email,
        assigned :  allQuizes.map(quiz => ({_id : quiz._id, title : quiz.title}))
    })

    try{
        await newUser.save()
        res.status(201).json({message : 'User created'})

    }
    catch(err){
        res.status(400).send('Unable to create a new account')
    }
})


app.get('/get-quiz/:id', async (req,res) => {
        const {id} = req.params

        try{
            const quizData = await Quiz.findOne({'_id' : id})
            res.status(201).json(quizData)
        }
        catch (err){
            res.status(400).json({message: "unable to get quiz data"})
        }
})


app.post('/create-quiz', async (req,res) => {
    const {title, questions} = req.body
    console.log(questions)
    const newQuiz = new Quiz({title, questions})
    try{
        await newQuiz.save()
        res.status(201).json({message : 'Quiz created'})
    }
    catch(err){
        res.status(400).send('Unable to create a new Quiz')
    }

})

app.put('/update-score/:uname', async (req, res) => {
    const {uname} = req.params
    const {_id, title, score} = req.body
    const isExistQ = false
    try{
        const udetails = await User.findOne({'userName' : uname})
        
        if(udetails.completed.length !== 0){
            console.log(udetails.completed.length)
            const isExistQ = udetails.completed.find(item => item._id === _id)
            if(!isExistQ){
                udetails.completed.push({_id : _id, title : title, score: score})
                udetails.assigned = udetails.assigned.filter(item => item._id !== _id)
            }
        }
        else{
            udetails.completed.push({_id : _id, title : title, score: score})
            udetails.assigned = udetails.assigned.filter(item => item._id !== _id)
        }

        await udetails.save()
    }

    catch(err){
        res.status(400).send('Unable to update')
    }
})

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})