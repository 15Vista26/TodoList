import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = { id: Date.now(), text: task, completed: false };
    setTasks([newTask, ...tasks]); // Naya task upar dikhega
    setTask("");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // --- Styles ---
  const styles = {
    container: {
      maxWidth: '2500px',
      margin: 'auto 400px',
      padding: '30px',
      borderRadius: '15px',
      backgroundColor: '#ffffff',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
    },
    header: { textAlign: 'center', color: '#333', marginBottom: '30px' },
    inputGroup: { display: 'flex', gap: '10px', marginBottom: '25px' },
    input: {
      flex: 1,
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #ddd',
      fontSize: '16px',
      outline: 'none'
    },
    addButton: {
      padding: '12px 20px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold'
    },
    listItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '15px',
      backgroundColor: '#f8f9fa',
      borderRadius: '10px',
      marginBottom: '12px',
      transition: '0.3s'
    },
    taskContent: { display: 'flex', flexDirection: 'column', gap: '4px' },
    statusBadge: (completed) => ({
      fontSize: '12px',
      padding: '2px 8px',
      borderRadius: '12px',
      width: 'fit-content',
      backgroundColor: completed ? '#d4edda' : '#fff3cd',
      color: completed ? '#155724' : '#856404',
      fontWeight: '600'
    }),
    buttonGroup: { display: 'flex', gap: '8px' }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>✅ Task Tracker</h2>

      {/* Input Section */}
      <div style={styles.inputGroup}>
        <input 
          style={styles.input}
          type="text" 
          placeholder="What needs to be done?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button style={styles.addButton} onClick={addTask}>Add Task</button>
      </div>

      {/* List Section */}
      <div>
        {tasks.map((item) => (
          <div key={item.id} style={styles.listItem}>
            <div style={styles.taskContent}>
              <span style={{ 
                fontSize: '17px', 
                textDecoration: item.completed ? 'line-through' : 'none',
                color: item.completed ? '#888' : '#333'
              }}>
                {item.text}
              </span>
              <span style={styles.statusBadge(item.completed)}>
                {item.completed ? 'Completed' : 'Pending'}
              </span>
            </div>

            <div style={styles.buttonGroup}>
              <button 
                onClick={() => toggleComplete(item.id)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: item.completed ? '#6c757d' : '#28a745',
                  color: 'white'
                }}
              >
                {item.completed ? 'Undo' : 'Done'}
              </button>
              <button 
                onClick={() => deleteTask(item.id)}
                style={{ padding: '8px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white' }}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {tasks.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>No tasks yet. Start by adding one!</p>
      )}
    </div>
  );
}

export default App;