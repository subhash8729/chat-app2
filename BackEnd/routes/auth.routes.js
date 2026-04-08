import express from "express"
import { login, signup } from "../controllers/auth.controllers.js"
import { findUser, sendData } from "../controllers/data.controllers.js"


const router = express.Router()
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended: true}))

router.post('/login',login)
router.get("/subhash",(req,res)=>{
    res.send("hello subhash")
})
router.post('/signup',signup)
router.get("/getallchats",sendData);
router.post("/finduser",findUser);
export default router
