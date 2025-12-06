"use client"

import { useState, useRef, useEffect } from "react"

const Header = ({ theme, font, onThemeToggle, onFontChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  const fontOptions = [
    { value: "sans-serif", label: "Sans Serif" },
    { value: "serif", label: "Serif" },
    { value: "mono", label: "Mono" },
  ]

  const currentFontLabel = fontOptions.find((opt) => opt.value === font)?.label

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="header">
      <div className="logo">
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="38" viewBox="0 0 34 38">
          <g fill="none" fillRule="evenodd" stroke="#838383" strokeLinecap="round" strokeWidth="1.5">
            <path d="M1 33V5a4 4 0 0 1 4-4h26.8A1.2 1.2 0 0 1 33 2.2v26.228M5 29h28M5 37h28" />
            <path strokeLinejoin="round" d="M5 37a4 4 0 1 1 0-8" />
            <path d="M11 9h12" />
          </g>
        </svg>
      </div>

      <div className="header-controls">
        <div className="font-selector" ref={dropdownRef}>
          <button className="font-selector-button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <span>{currentFontLabel}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="8"
              viewBox="0 0 14 8"
              className={isDropdownOpen ? "rotate" : ""}
            >
              <path fill="none" stroke="#A445ED" strokeWidth="1.5" d="m1 1 6 6 6-6" />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="font-dropdown">
              {fontOptions.map((option) => (
                <button
                  key={option.value}
                  className={`font-option font-${option.value} ${font === option.value ? "active" : ""}`}
                  onClick={() => {
                    onFontChange(option.value)
                    setIsDropdownOpen(false)
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="divider"></div>

        <button className="theme-toggle" onClick={onThemeToggle}>
          <div className="toggle-switch">
            <div className={`toggle-slider ${theme === "dark" ? "active" : ""}`}></div>
          </div>
          {theme === "light" ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
              <path
                fill="none"
                stroke="#757575"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M11 1v2M11 19v2M3.22 3.22l1.42 1.42M17.36 17.36l1.42 1.42M1 11h2M19 11h2M3.22 18.78l1.42-1.42M17.36 4.64l1.42-1.42M16 11a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"
              />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
              <path
                fill="none"
                stroke="#A445ED"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M1 10.449a10.544 10.544 0 0 0 19.993 4.686C11.544 15.135 6.858 10.448 6.858 1A10.545 10.545 0 0 0 1 10.449Z"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
