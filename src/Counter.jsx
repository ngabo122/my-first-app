import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      textAlign: 'center',
      padding: '40px',
      backgroundColor: '#1e2a38',
      color: 'white'
    }}>
      <h2>Counter</h2>
      <h1 style={{ fontSize: '80px', margin: '20px 0' }}>{count}</h1>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        <button onClick={() => setCount(count - 1)} style={{
          padding: '10px 30px', fontSize: '24px',
          backgroundColor: '#e74c3c', color: 'white',
          border: 'none', borderRadius: '8px', cursor: 'pointer'
        }}>-</button>
        <button onClick={() => setCount(0)} style={{
          padding: '10px 30px', fontSize: '24px',
          backgroundColor: '#555', color: 'white',
          border: 'none', borderRadius: '8px', cursor: 'pointer'
        }}>Reset</button>
        <button onClick={() => setCount(count + 1)} style={{
          padding: '10px 30px', fontSize: '24px',
          backgroundColor: '#00e5ff', color: 'black',
          border: 'none', borderRadius: '8px', cursor: 'pointer'
        }}>+</button>
      </div>
    </div>
  );
}

export default Counter;