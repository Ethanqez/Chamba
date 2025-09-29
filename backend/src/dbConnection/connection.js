const mongoose = require('mongoose');
const uri = "mongodb+srv://dbUser:izannohayclave123123@cluster0.sao4mos.mongodb.net/"; 

module.exports = () => mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
