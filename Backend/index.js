import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import pool from './db.js';
const app = express();


app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res)=>{
    res.status(200).json({message: "Hello, Worlddd!"});
});

app.post('/user-login', async (req, res)=>{
    // console.log("check line 17: ", req.body);
    const email = req.body.email;
    const password = req.body.password;
    const user = await pool.query(
        `select * from users where email = '${email}'`
    );
    console.log(user);
    
    if(user[0].length === 0){
        res.status(404).json({message: "User not found"});
        return;
    }
    const isPasswordValid = await bcrypt.compare(password, user[0][0].passwordHash);
    if(!isPasswordValid){
        res.status(401).json({message: "Invalid password"});
        return;
    }
    // console.log("Is Password correct? ",isPasswordValid);
    
    res.status(200).json({message: "Login successful", user: user[0][0]});
});

app.post('/register-new-user', async (req, res)=>{
    
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
        `insert into users(name, email, passwordHash) VALUES ('${name}', '${email}', '${passwordHash}')`
    );
    console.log('password hash: ', passwordHash);
    console.log('new user: ', newUser);
    res.status(200).json({message: "User registered successfully"});
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});