import React from 'react';

const TodoItem = ({ text, completed, onComplete, onRemove }) => {
  return (
    <li className={`todo-item${completed ? ' completed' : ''}`}>
      <span>{text}</span>
      <button onClick={onComplete}>Complete</button>
      <button onClick={onRemove}>Remove</button>
    </li>
  );
};

export default TodoItem;