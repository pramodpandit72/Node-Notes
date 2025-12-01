import express from "express";
import session from "express-session";

const app = express();

app.use(session({secret: 'my_secret_key', resave: false, cookie: {maxAge: 60000}}));

app.get('/', (req, res) => {
    if(!req.session.views){
        req.session.views = 1;
    }else{
        req.session.views++;
    }
    res.send(`Number of views: ${req.session.views}`)
})

// app.listen(2110, (req, res) => {
//     console.log("Server is running");
    
// })
