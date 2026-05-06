import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')

  return (
    <div id="center" className="app-container">
      <h1>Welcome</h1>
      <div className="input-container">
        <label htmlFor="nameInput" className="input-label">Enter your name:</label>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name here..."
          className="name-input"
        />
      </div>
      <div className="display-container">
        {name ? (
          <p className="greeting"><span className="highlight">{name}</span></p>
        ) : (
          <p className="greeting-placeholder">Your name will appear here.</p>
        )}
      </div>
    </div>
  )
}

export default App
