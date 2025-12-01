import express from "express";
const router = express.Router();

router.use((req, res, next) => {
    console.log('User route accessed at', new Date().toLocaleDateString());
    next();
});

router.get('/', (req, res) =>{
    res.send('List of all the user');
});

router.post('/', (req, res) =>{
    res.send('New user created');
});

export default router;