import { Routes, Route, Link } from 'react-router-dom'
// Import your components (you'll create these files next)
import Calculator from './pages/Calculator'
import History from './pages/History'

function App() {
  return (
    <div className="App">
      <nav>
        {/* Simple navigation menu */}
        <Link style={{ marginRight: '10px' }} to="/">Calculator</Link>
        <Link to="/history">Trip History</Link>
      </nav>

      <hr />

      {/* The Routes container decides what to render based on the URL */}
      <Routes>
        <Route path="/" element={<Calculator />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  )
}

export default App