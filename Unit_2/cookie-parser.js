// import express from "express";
// import cookieParser from "cookie-parser";

// const app = express();

// app.use(cookieParser("mySecretKey")); 

// app.get('/setcookie', (req, res) => {
//     res.cookie('theme', 'dark', {maxAge: 900000, httpOnly: true});

//     res.cookie('sid', 'abc123', {signed: true, httpOnly: true});

//     res.send('cookie set');
// })

// app.get('/read', (req, res) => {
//     console.log(req.cookies);
//     console.log(req.signedCookies);
//     res.json({cookies: req.cookies, signed: req.signedCookies})
    
// })

// app.listen(2100, (req, res) => {
//     console.log("Server is running");
// })


import express from "express";
import cookieSession from "cookie-session";

const app = express();

app.use(cookieSession({name: 'session', keys: ['secret_key'], maxAge: 24*60*60*1000}))

app.get('/', (req, res) => {
    if(!req.session.views){
        req.session.views = 1;
    }else{ 
        req.session.views++;
    }
    res.send(`Number of views: ${req.session.views}`);
});

app.listen(2100, (req, res) => {
    console.log("server is running");
    
})