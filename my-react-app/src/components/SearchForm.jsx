"use client"

import { useState } from "react"

const SearchForm = ({ onSearch, error }) => {
  const [inputValue, setInputValue] = useState("")
  const [showError, setShowError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) {
      setShowError(true)
      return
    }
    setShowError(false)
    onSearch(inputValue)
  }

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
    if (showError && e.target.value.trim()) {
      setShowError(false)
    }
  }

  return (
    <div className="search-section">
      <form onSubmit={handleSubmit} className="search-form">
        <div className={`search-input-wrapper ${showError ? "error" : ""}`}>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Search for any word..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
              <path
                fill="none"
                stroke="#A445ED"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m12.663 12.663 3.887 3.887M1 7.664a6.665 6.665 0 1 0 13.33 0 6.665 6.665 0 0 0-13.33 0Z"
              />
            </svg>
          </button>
        </div>
      </form>
      {showError && <p className="error-message">Whoops, can't be empty...</p>}
    </div>
  )
}

export default SearchForm
