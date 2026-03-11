const mongoose = require('mongoose');

const connectdb = async () =>{
     const tobeconect = await mongoose.connect('mongodb://localhost:27017/contactdb')
        .then(()=>{
            console.log("mongodb connected")
        })
        .catch((err)=>{
            console.log(err);
        })  
}


module.exports = connectdb;

