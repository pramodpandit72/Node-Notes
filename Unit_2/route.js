import express from 'express'
// const express = require('express')

const app = express()

app.use(express.json())

app.get('/greet', (req, res) => {
    res.send("Hello")
});

app.post('/greet', (req, res) => {
    const { name } = req.body;
    res.send(`HELLO WORLD ${name}!`)
})


app.listen(3000, () => {
    console.log("Server is Running")
})


// curl -X POST 
// http://localhost:3000/greet\
// -H "content-type: application/json"\
// -d '{"name" : "Komal"}'

