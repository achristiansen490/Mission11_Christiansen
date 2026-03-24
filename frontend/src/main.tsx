// Import React's StrictMode for development warnings and the createRoot function for rendering
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Import Bootstrap CSS for styling
import 'bootstrap/dist/css/bootstrap.min.css'
// Import custom CSS styles
import './index.css'
// Import the main App component
import App from './App.tsx'

// Create a root for the React application and render the App component inside StrictMode
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
