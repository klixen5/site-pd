import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
  }, [location.key])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const handleResize = () => {
      if (desktop.matches) setIsOpen(false)
    }

    desktop.addEventListener('change', handleResize)
    return () => desktop.removeEventListener('change', handleResize)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen) {
      if (dialog.open) dialog.close()
      return
    }

    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  const openMenu = () => setIsOpen(true)
  const closeMenu = () => setIsOpen(false)

  const handleBackdropClick = event => {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom
    if (outside) closeMenu()
  }

  return { dialogRef, isOpen, openMenu, closeMenu, handleBackdropClick }
}
