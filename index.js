const express = require('express')
const urlRouter = require('./routes/url_route')
const staticRouter = require('./routes/static_router.js')
const userRouter = require('./routes/user_route.js')
const {connectDB} = require("./db_connection.js")
const URL = require('./models/url_model.js')
const path = require('path')
const cookieParser = require('cookie-parser')
const {checkForAuthentication,restrictTo} = require('./middlewares/auth.js')

const app = express()

const PORT = 8001

connectDB(`mongodb+srv://SatyamGupta:satyam123@basicbackendproject.zebfuft.mongodb.net/urlShortener_pg`)
.then(() =>{
    let port = PORT
    app.listen(port, () => {
        console.log(`Server is running at port: ${port}`)
    })
})
.catch((err) => {
    console.log("MONGO db connection failed !!!",err);
    
})

app.set("view engine","ejs")
app.set("views",path.resolve("./views")) // it is telling that I have all view files in ./views

app.use(express.json()) // to get body data

app.use(express.urlencoded({extended:false})) // to get form data

app.use(cookieParser()) // to parse cookies

app.use(checkForAuthentication)
//routes

// app.get("/test",async(req,res) => {
//     const allUrls = await URL.find({})
//     return res.render('home',{
//         urls:allUrls
//     })  // to render desired ejs file , we can parse variables also
// })

app.use("/",staticRouter)

app.use("/url",restrictTo(["NORMAL"]),urlRouter)

app.use("/user",userRouter)

