import mongoose, { Schema } from "mongoose";

const userModel = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        minlength: 3,
        maxlength: 30,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
        validate: {
            validator: validator.isEmail,
            message: " invalid email format"
        }
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },

})

export const User = mongoose.model('User', userModel)
