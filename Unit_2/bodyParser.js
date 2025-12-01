import express from "express";
import bodyParser from "body-parser";

const app = express();

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send(`
        <form method="POST" action="/submit">
            <input type="text" name="username" placeholder="Enter your name" required>
            <button type="submit">Submit</button>
        </form>
    `);
});

app.post('/submit', (req, res) => {
    const { username } = req.body;
    res.send(`
        <h1>Welcome, ${username}!</h1>
        <br>
        <a href="/">
            <button>Go Back to Form</button>
        </a>
    `);
});


app.listen(4000, () => {
    console.log("Server is running");
});