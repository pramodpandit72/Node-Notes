import express from "express";

const app = express();

app.use((req, res, next) => {
    console.log("[Golobal]" + req.method + " " + req.url);
    next();
})

app.all(/^\/admin/, (req, res, next) => {
    console.log("Admin, Guard running for all /admin routes ");
    next();
})

app.get('/', (req, res) => {
    res.send('Home Page is Here!')
})

app.get('/admin', (req, res) => {
    res.send('This is Admin Page')
})

app.get('/admin/user', (req, res) => {
    res.send('Admin User List')
})

app.listen(2000, (req, res) => {
    console.log("Server is running");
})