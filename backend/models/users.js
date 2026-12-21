import mongoose from 'mongoose'


const users = new mongoose.Schema({
    userName : { 
        type: String, 
        required: true,
        unique: true,
      },
    psswd : { 
        type: String, 
        required: true,
      },
    email : { 
        type: String, 
        required: true,
        unique: true,
        // match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
      },
    assigned: {
        type: [{ _id: String, title: String }],
        default: [],  
      },
    completed : {
        type: [
          { 
            _id: String, 
            title: String, 
            // selectedOption : String,
            score: { type: Number, default: 0 }
          }
        ], 
        default: []
      }
})


const User = mongoose.model('Users', users)

export default User