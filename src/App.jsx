import { useState } from 'react'
import './App.css'
import PrimaryButton from './components/PrimaryButton.jsx'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main style={{ maxWidth: 720, margin: '48px auto', padding: 24, lineHeight: 1.5 }}>
      <h1>My React App</h1>
      <p>If you can see this, your React + Vite setup is working.</p>

      <section style={{ marginTop: 24 }}>
        <PrimaryButton onClick={() => setCount(c => c + 1)}>
          Clicks: {count}
        </PrimaryButton>
      </section>

      <hr style={{ margin: '32px 0' }} />
      <p>Next up, we’ll add routing with multiple pages.</p>
    </main>
  )
}
