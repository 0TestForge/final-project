"use client"

import { useState, useEffect } from "react"
import Header from "./components/Header"
import SearchForm from "./components/SearchForm"
import DictionaryResult from "./components/DictionaryResult"
import EmptyState from "./components/EmptyState"
import NotFoundState from "./components/NotFoundState"
import "./styles/App.css"

function App() {
  const [theme, setTheme] = useState("light")
  const [font, setFont] = useState("sans-serif")
  const [searchWord, setSearchWord] = useState("")
  const [dictionaryData, setDictionaryData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  useEffect(() => {
    document.body.className = `font-${font}`
  }, [font])

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"))
  }

  const handleSearch = async (word) => {
    if (!word.trim()) {
      setError("empty")
      return
    }

    setLoading(true)
    setError(null)
    setSearchWord(word)

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)

      if (!response.ok) {
        setError("not-found")
        setDictionaryData(null)
      } else {
        const data = await response.json()
        setDictionaryData(data[0])
        setError(null)
      }
    } catch (err) {
      setError("not-found")
      setDictionaryData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <Header theme={theme} font={font} onThemeToggle={toggleTheme} onFontChange={setFont} />

        <SearchForm onSearch={handleSearch} error={error === "empty"} />

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
          </div>
        )}

        {!loading && !dictionaryData && !error && <EmptyState />}

        {!loading && error === "not-found" && <NotFoundState word={searchWord} />}

        {!loading && dictionaryData && <DictionaryResult data={dictionaryData} />}
      </div>
    </div>
  )
}

export default App
