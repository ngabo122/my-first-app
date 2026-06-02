import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  function addTodo() {
    if (input.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  }

  function toggleTodo(id) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div style={{
      padding: '40px',
      backgroundColor: '#243342',
      color: 'white',
      minHeight: '400px'
    }}>
      <h2 style={{ marginBottom: '20px' }}>To-Do List</h2>

      {/* Input */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a new task..."
          style={{
            flex: 1, padding: '12px',
            borderRadius: '8px', border: 'none',
            fontSize: '16px', backgroundColor: '#1e2a38',
            color: 'white'
          }}
        />
        <button onClick={addTodo} style={{
          padding: '12px 24px', backgroundColor: '#00e5ff',
          color: 'black', border: 'none',
          borderRadius: '8px', cursor: 'pointer',
          fontSize: '16px', fontWeight: 'bold'
        }}>Add</button>
      </div>

      {/* List */}
      {todos.map(todo => (
        <div key={todo.id} style={{
          display: 'flex', alignItems: 'center',
          gap: '15px', padding: '12px',
          backgroundColor: '#1e2a38', borderRadius: '8px',
          marginBottom: '10px'
        }}>
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggleTodo(todo.id)}
            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
          />
          <span style={{
            flex: 1, fontSize: '16px',
            textDecoration: todo.done ? 'line-through' : 'none',
            color: todo.done ? '#888' : 'white'
          }}>{todo.text}</span>
          <button onClick={() => deleteTodo(todo.id)} style={{
            backgroundColor: '#e74c3c', color: 'white',
            border: 'none', borderRadius: '6px',
            padding: '6px 12px', cursor: 'pointer'
          }}>Delete</button>
        </div>
      ))}

      {todos.length === 0 && (
        <p style={{ color: '#888', textAlign: 'center' }}>No tasks yet. Add one above!</p>
      )}
    </div>
  );
}

export default TodoList;