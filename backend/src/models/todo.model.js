import mongoose, {Schema} from "mongoose";

const todoModel = new Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    completed: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

export const Todo = mongoose.model('Todo', todoModel);