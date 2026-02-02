import { useState } from 'react'
import Invitation from './components/Invitation'
import Celebration from './components/Celebration'
import './App.css' // Ensure existing styles are respected if any, but we used index.css mostly

function App() {
  const [isAccepted, setIsAccepted] = useState(false)

  return (
    <>
      {!isAccepted ? (
        <Invitation onYes={() => setIsAccepted(true)} />
      ) : (
        <Celebration />
      )}
    </>
  )
}

export default App
