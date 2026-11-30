import { useState } from 'react'
import { Routes, Route, Link } from 'react-router';
import './App.css'
import { FeedbackBoard } from './components/FeedbackBoard';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <div>
            {/* Navigation Bar */}
            {/* <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <Link to="/">Home</Link>
            </nav> */}

            {/* Route Definitions */}
            {/* <Routes>
              <Route path="*" element={<h2>404: Page Not Found</h2>} />
            </Routes> */}
          </div>

        </div>
        <h1>Get started</h1>
      </section>
      <FeedbackBoard />
    </>
  )
}

export default App
