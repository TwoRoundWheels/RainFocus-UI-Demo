import { useEffect, useState } from 'react'
import './App.scss'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import MainView from './components/MainView/MainView'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 960
      setIsMobile(mobile)
      setIsSidebarOpen(!mobile)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const toggleSidebar = () => setIsSidebarOpen((s) => !s)

  const mobileOpen = isMobile && isSidebarOpen

  return (
    <>
      <Sidebar mobileOpen={mobileOpen} onClose={toggleSidebar} />
      {mobileOpen && <div className="sidebar-backdrop" onClick={toggleSidebar} />}
      <div className="main-view-container">  
        <Header onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <MainView />
      </div>  
    </>
  )
}

export default App
