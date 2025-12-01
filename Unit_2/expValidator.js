import express from 'express';
import { body, validationResult } from 'express-validator';

const app = express();

app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send(`
        <form method="POST" action="/register">
            <input type="text" name="email" placeholder="Enter your email" required>
            <input type="password" name="password" placeholder="Enter your Password" required>
            <button type="submit">Register</button>
        </form>
    `);
});

app.post('/register', [
    body('email').isEmail().withMessage('Invalid email format'),
    body('password').isLength({ min: 5 }).withMessage('Password must be at least 5 characters')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.send(`<h3>Error: ${JSON.stringify(errors.array())}</h3>`);
    }
    res.send('<h3>Registration Successful</h3>');
});

app.listen(4000, () => {
    console.log("Server is Running on port 4000");
});