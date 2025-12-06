"use client"

import { useState } from "react"

const DictionaryResult = ({ data }) => {
  const [isPlaying, setIsPlaying] = useState(false)

  const audioUrl = data.phonetics?.find((p) => p.audio)?.audio
  const phonetic = data.phonetic || data.phonetics?.find((p) => p.text)?.text

  const playAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl)
      setIsPlaying(true)
      audio.play()
      audio.onended = () => setIsPlaying(false)
    }
  }

  return (
    <div className="dictionary-result">
      <div className="word-header">
        <div className="word-info">
          <h1 className="word-title">{data.word}</h1>
          {phonetic && <p className="phonetic">{phonetic}</p>}
        </div>
        {audioUrl && (
          <button className={`play-button ${isPlaying ? "playing" : ""}`} onClick={playAudio}>
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21">
              <path fill="#A445ED" d="M7 4.5v12l9-6-9-6z" />
            </svg>
          </button>
        )}
      </div>

      {data.meanings?.map((meaning, index) => (
        <div key={index} className="meaning-section">
          <div className="part-of-speech-header">
            <h2 className="part-of-speech">{meaning.partOfSpeech}</h2>
            <div className="divider-line"></div>
          </div>

          <div className="definitions-section">
            <h3 className="section-title">Meaning</h3>
            <ul className="definitions-list">
              {meaning.definitions?.map((def, defIndex) => (
                <li key={defIndex} className="definition-item">
                  <p className="definition-text">{def.definition}</p>
                  {def.example && <p className="example-text">"{def.example}"</p>}
                </li>
              ))}
            </ul>
          </div>

          {meaning.synonyms?.length > 0 && (
            <div className="synonyms-section">
              <h3 className="section-title">Synonyms</h3>
              <div className="synonyms-list">
                {meaning.synonyms.map((synonym, synIndex) => (
                  <button key={synIndex} className="synonym-link" onClick={() => window.location.reload()}>
                    {synonym}
                  </button>
                ))}
              </div>
            </div>
          )}

          {meaning.antonyms?.length > 0 && (
            <div className="antonyms-section">
              <h3 className="section-title">Antonyms</h3>
              <div className="antonyms-list">
                {meaning.antonyms.map((antonym, antIndex) => (
                  <span key={antIndex} className="antonym-text">
                    {antonym}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {data.sourceUrls?.length > 0 && (
        <div className="source-section">
          <h3 className="source-title">Source</h3>
          <a href={data.sourceUrls[0]} target="_blank" rel="noopener noreferrer" className="source-link">
            {data.sourceUrls[0]}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M6.09 3.545H2.456A1.455 1.455 0 0 0 1 5v6.545A1.455 1.455 0 0 0 2.456 13H9a1.455 1.455 0 0 0 1.455-1.455V7.91m-5.091.727 7.272-7.272m0 0H9m3.636 0V5"
              />
            </svg>
          </a>
        </div>
      )}
    </div>
  )
}

export default DictionaryResult
