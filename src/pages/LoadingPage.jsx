import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoadingPage.css'

function LoadingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home')
    }, 3000) // Show loading for 3 seconds

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="loading-page">
      <div className="logo-container">
        <div className="logo-animated">VEDRON</div>
      </div>
    </div>
  )
}

export default LoadingPage