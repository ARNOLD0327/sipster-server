import mongoose from 'mongoose';
const coffeeSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true},

        description:{
            type:String,
            required:true},
        ingredients:{
            type:[String],
            required:true},
            price:{
                type:Number,
                required:true,
            },
        image:{
            type:String,
            required:false,
        },
            type:{
                type:String,
                required:true,
            }        
})
const Coffee=mongoose.model("Coffee",coffeeSchema);
export default Coffee;