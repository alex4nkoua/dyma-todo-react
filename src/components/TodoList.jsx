import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";

function TodoList({
	todoList,
	deleteTodo,
	toggleTodo,
	toggleEditTodo,
	editTodo,
	selectTodo,
}) {
	return todoList.length ? (
		<ul>
			{todoList.map((todo) =>
				todo.edit ? (
					<EditTodo
						key={todo.id}
						todo={todo}
						cancelEditTodo={() => toggleEditTodo(todo.id)}
						editTodo={(content) => editTodo(todo.id, content)}
					/>
				) : (
					<TodoItem
						key={todo.id}
						todo={todo}
						deleteTodo={() => deleteTodo(todo.id)}
						toggleTodo={() => toggleTodo(todo.id)}
						editTodo={() => toggleEditTodo(todo.id)}
						selectTodo={() => selectTodo(todo.id)}
					/>
				)
			)}
		</ul>
	) : (
		<p> Aucune Todo pour le moment</p>
	);
}

export default TodoList;
