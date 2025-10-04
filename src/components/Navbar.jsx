import { useEffect, useState } from 'react'
import Button from './Button'

export default function Navbar() {
  const [theme, setTheme] = useState('light')

  // Initialize from localStorage or system preference
  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const initial = stored || 'dark'
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])

  // Toggle handler
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    localStorage.setItem('theme', next)
  }

  return (
    <div className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="font-extrabold text-xl tracking-tight text-[#1d1d1f]">MN<span className="text-[#0071e3]">.</span></a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black/70">
          <a href="#about" className="hover:text-[#1d1d1f]">About</a>
          <a href="#skills" className="hover:text-[#1d1d1f]">Skills</a>
          <a href="#projects" className="hover:text-[#1d1d1f]">Projects</a>
          <a href="#contact" className="hover:text-[#1d1d1f]">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="neumo-inset rounded-xl px-3 py-2 text-sm hover:-translate-y-0.5">
            {theme === 'dark' ? (
              <span className="flex items-center gap-2"><SunIcon/> Light</span>
            ) : (
              <span className="flex items-center gap-2"><MoonIcon/> Dark</span>
            )}
          </button>
          <Button href="#contact" className="hidden md:inline-flex">Hire Me</Button>
        </div>
      </div>
    </div>
  )
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}
