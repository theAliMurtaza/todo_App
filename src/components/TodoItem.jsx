import { useState } from "react";

const TodoItem = ({
    todo,
    deleteTodo,
    toggleTodo,
    editTodo
}) => {

    const [isEditing, setIsEditing] = useState(false);

    const [newText, setNewText] = useState(todo.text);

    const save = () => {
        editTodo(todo.id, newText);
        setIsEditing(false);
    };

    return (

        <div className="todo">

            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
            />

            {
                isEditing
                    ?

                    <input
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                    />

                    :

                    <span
                        style={{
                            textDecoration: todo.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {todo.text}
                    </span>
            }

            {
                isEditing

                    ?

                    <button onClick={save}>
                        Save
                    </button>

                    :

                    <button
                        onClick={() => setIsEditing(true)}
                    >
                        Edit
                    </button>

            }

            <button
                onClick={() => deleteTodo(todo.id)}
            >
                Delete
            </button>

        </div>
    );
};

export default TodoItem;