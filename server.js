const express=require('express');
const PORT=3000;
const app=express();
const bookRoute=require('./routes/bookRoute');

app.use('/books',bookRoute);

app.listen(PORT,()=>{
    console.log(`Server listening http://localhost:${PORT}`);
});