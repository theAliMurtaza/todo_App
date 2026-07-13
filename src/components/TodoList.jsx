import TodoItem from "./TodoItem";

const TodoList = ({
    todos,
    deleteTodo,
    toggleTodo,
    editTodo
}) => {

    return (

        <div>

            {
                todos.length === 0
                    ? <p>No Todos Found</p>
                    : todos.map(todo => (

                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            deleteTodo={deleteTodo}
                            toggleTodo={toggleTodo}
                            editTodo={editTodo}
                        />

                    ))
            }

        </div>
    );
};

export default TodoList;