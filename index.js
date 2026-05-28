const express = require('express');

const app = express();

app.use(express.json());


app.get('/', (req, res)=>{
    res.status(200).send("Hello Express from Docker");
})



app.listen(8080, ()=>{
    console.log("Express Listening on 8080");
});

