import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [serverStatus, setServerStatus] = useState('Checking...');
  const [message, setMessage] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    // Check server health
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setServerStatus('✅ Connected');
        setMessage(data.status);
      })
      .catch(() => {
        setServerStatus('❌ Disconnected');
        setMessage('Failed to connect to backend');
      });
  }, []);

  const handleFetchHello = async () => {
    try {
      const res = await fetch('/api/hello');
      const data = await res.json();
      setResponses([...responses, { text: data.message, timestamp: new Date().toLocaleTimeString() }]);
    } catch (error) {
      setResponses([...responses, { text: 'Error: ' + error.message, timestamp: new Date().toLocaleTimeString() }]);
    }
  };

  const handleSendData = async () => {
    if (!inputValue.trim()) return;
    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: inputValue })
      });
      const data = await res.json();
      setResponses([...responses, { text: `Server received: "${data.received}"`, timestamp: new Date().toLocaleTimeString() }]);
      setInputValue('');
    } catch (error) {
      setResponses([...responses, { text: 'Error: ' + error.message, timestamp: new Date().toLocaleTimeString() }]);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🚀 Fullstack App</h1>
        
        <div className="status">
          <p>Server Status: <span className={serverStatus.includes('✅') ? 'connected' : 'disconnected'}>{serverStatus}</span></p>
          <p className="status-message">{message}</p>
        </div>

        <div className="actions">
          <button onClick={handleFetchHello} className="btn btn-primary">
            Fetch Message from Backend
          </button>
        </div>

        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendData()}
            placeholder="Enter a message..."
            className="input"
          />
          <button onClick={handleSendData} className="btn btn-secondary">
            Send Data
          </button>
        </div>

        <div className="responses">
          <h3>Responses from Server:</h3>
          {responses.length === 0 ? (
            <p className="empty">No responses yet. Try clicking the buttons above!</p>
          ) : (
            <ul>
              {responses.map((resp, idx) => (
                <li key={idx}>
                  <span className="time">[{resp.timestamp}]</span> {resp.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="info">
          <p>Ready to deploy? Check the README.md file for deployment instructions!</p>
        </div>
      </div>
    </div>
  );
}

export default App;
