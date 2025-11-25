import { Router } from 'express';
import { createTodo,
        getAllTodos,
        updateTodo,
        deleteTodo} from '../controllers/todo.controller.js';

        const router = Router();

        router.route('/').post(createTodo);
        router.route('/').get(getAllTodos);
        router.route('/:id').put(updateTodo);
        router.route('/:id').delete(deleteTodo);
       

        



        export default router;

    