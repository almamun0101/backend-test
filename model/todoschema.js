const { default: mongoose } = require("mongoose");
const { Schema} = mongoose


let todoschema = new Schema({
    name : {
        type :  String,
    },

    age : {
        type: Number,
    }
})




module.exports= mongoose.model("todolist", todoschema)