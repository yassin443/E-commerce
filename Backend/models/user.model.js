const mongoose = require('mongoose')

const User = new mongoose.Schema({

name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
   updatedAt: { type: Date, default: Date.now },
    role : { type: String, enum: ['user', 'admin' ,'moderator'], default: 'user' }







})