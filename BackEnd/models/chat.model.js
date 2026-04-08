import mongoose from "mongoose";


const chatSchema = new mongoose.Schema({
    messages:{
        type:Object,
        timeStamp:true,
    }
    
})


const chatModel = mongoose.model("chat",chatSchema)

export default chatModel;