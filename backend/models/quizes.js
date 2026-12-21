import mongoose from "mongoose";


const quizes = new mongoose.Schema({
    title : {
        type : String,
        required: true,
    },

    questions : {
        type : [{
            question : String,
            option1 : String,
            option2 : String,
            option3 : String,
            option4 : String,
            answer : String
        }],
    },
})

const Quiz = mongoose.model('Quizes', quizes)

export default Quiz