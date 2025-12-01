import express from "express";
import session from "express-session";
import bodyParser from "body-parser";

const app = express();

app.use(session({secret: 'my_secret', resave: false, saveUninitialized: false}))
app.use(bodyParser.urlencoded({extended: false}))

app.get('/login', (req, res) => {
    res.send(`<form method="POST" action="/login">
        <input type="text" name="username" placeholder="Enter your name" required>
        <input type="password" name="password" placeholder="password" required>
        <button type="submit"> Login </button>
        </form>
        `)
})

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if(username === "Rahul" && password ==="12345"){
        // req.session.user = { username };
        req.session.user = { username: "Rahul"};
        res.send('Logged in');
    }else{
        res.status(401).send("Invalid Credentials")
    }
});

function ensureAuth(req, res, next) {
    if(req.session && req.session.user)
        return next();
    res.status(401).send('Unauthorised');
}

app.get('/dashboard', ensureAuth, (req, res) => {
    res.send(`Welcome to Dashboard user ${req.session.user.username}`)
})

app.listen(3000, (req, res) => {
    console.log("Server is running");
    
})



// curl -X POST 
// -d "username=user&password=pass"
// http://localhost:3000/




// Sample Question
// Protect dashboard route using sessioin authentication
// - create login post route storing session data
// - restrict dashboard route so only logedin user can access it and other should recieve not allowed