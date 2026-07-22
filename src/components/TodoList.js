import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onTodoComplete, onTodoRemove }) => {
  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          text={todo.text}
          completed={todo.completed}
          onComplete={() => onTodoComplete(index)}
          onRemove={() => onTodoRemove(index)}
        />
      ))}
    </ul>
  );
};

export default TodoList;