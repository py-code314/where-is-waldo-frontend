/* -------------------------- Styles ------------------------------ */
import styles from './App.module.css'
/* --------------------------- Hooks ------------------------------ */
import { useState, useRef } from 'react'
import { useOnClickOutside } from './hooks/useClick'
/* -------------------------- Context ----------------------------- */
import { NavbarContext } from './contexts/navbar/NavbarContext'
/* ------------------------- Components --------------------------- */
import { Outlet } from 'react-router'
import Header from './components/layouts/header/Header'
import Footer from './components/layouts/footer/Footer'

function App() {
  // State
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Refs
  const navbarRef = useRef(null)

  // Close menu if clicked outside of Navbar
  useOnClickOutside(navbarRef, () => setIsMenuOpen(false))

  return (
    <>
      <div className={styles.app}>
        <NavbarContext value={{ navbarRef, isMenuOpen, setIsMenuOpen }}>
          <Header />
        </NavbarContext>

        <Outlet />

        <Footer />
      </div>
    </>
  )
}

export default App
