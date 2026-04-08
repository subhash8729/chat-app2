import mongoose from "mongoose";

const all_user_data_ki_schema = new mongoose.Schema({
    username:{
        type:String,
        trim:true,
    },
    isOnline:Boolean,
})

const userdata_ka_model = mongoose.model("userdata",all_user_data_ki_schema);

export default userdata_ka_model;