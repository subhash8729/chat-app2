import { create } from "zustand";

const store = create(set=>({
    
    userData:[],
    addNewUser : ()=>{},
    updateMessage: (username, message,time)=>{
        set(state=>({
            userData:[...state.userData,{
                username:username,
                message:{
                    message:message,
                    time:time,
                }
            }]
        }))
    }   //to append message inside userData, it will create a object in userdata--> message

}))
export default store