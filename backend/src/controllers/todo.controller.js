import { Todo } from "../models/todo.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

        
         


// Create a new Todo
const createTodo = asyncHandler( async (req, res) => {
    try {
        const { title, completed } = req.body;
        const todo = await Todo.create({ title });
        res
        .status(201)
        .json(
            new apiResponse(201, todo, 'Todo created successfully')
        );
    } catch (error) {
        throw new apiError(500, 'Internal Server Error');
        
    }
})


// Get all Todos
const getAllTodos = asyncHandler( async (req, res) => {
    try {
        const todos =  await Todo.find().sort({ createdAt: -1 });
        res
        .status(200)
        .json(
            new apiResponse(200, todos, "todos fetched successfully")
        )
        
    } catch (error) {
        throw new apiError(500, 'did not get todos');
    }
});

//update todo
const updateTodo = asyncHandler( async (req, res) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;
        const updated = await Todo.findByIdAndUpdate(id, {title, completed}, { new: true} )
        res
        .status(200)
        .json(
            new apiResponse(200, updated, 'todo updated successfully')
        )
    } catch (error) {
        throw new apiError(500, 'did not update todo');
    }
})

//delete todo
const deleteTodo = asyncHandler(async(req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Todo.findByIdAndDelete(id);
        res
        .status(200)
        .json(
            new apiResponse(200, deleted, 'todo deleted successfully')
        )
    } catch (error) {
        throw new apiError(500, 'did not delete todo');
    }
}
);



export { createTodo,
        getAllTodos,
        updateTodo,
        deleteTodo
}
