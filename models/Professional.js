const mongoose = require('mongoose')
const professionalSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength:[3, "Name must be atleast 3 characters long"]
    },
    category:{
        type: String,
        required: true,
        //Restricts category to exact words
        enum: ['Developer','Designer','Manager']
    },
},{timestamps: true})
module.exports= mongoose.model('Professional', professionalSchema)

