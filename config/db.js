import mongoose from "mongoose";
const connect=async()=>{
    try{
          await mongoose.connect(process.env.MONGO);
    console.log("database connected successfully");
    }
    catch(err){
        console.log("the error is",err)
    }
}
// connect();  // Remove this call
export default connect;