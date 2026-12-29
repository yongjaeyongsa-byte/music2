import { useEffect, useState } from 'react'
import { MOODS } from './moods.js'
import { searchTracks } from './api.js'
import TrackCard from './components/TrackCard.jsx'
import './App.css'

// LocalStorage에서 즐겨찾기 목록을 불러옵니다. 저장된 값이 깨졌으면 빈 목록을 씁니다.
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem('favorites')) ?? []
  } catch {
    return []
  }
}

export default function App() {
  const [moodId, setMoodId] = useState('happy')
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [favorites, setFavorites] = useState(loadFavorites)
  const [showFavorites, setShowFavorites] = useState(false)
  const [playingId, setPlayingId] = useState(null)

  const mood = MOODS.find((m) => m.id === moodId)

  // 즐겨찾기가 바뀔 때마다 LocalStorage에 저장합니다.
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // 감정이 바뀌면 그 감정에 맞는 검색어로 노래를 다시 찾습니다.
  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError('')

    searchTracks(mood.term)
      .then((result) => {
        if (!ignore) setTracks(result)
      })
      .catch(() => {
        if (!ignore) setError('음악을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true // 응답이 늦게 와도 이전 감정의 결과는 무시합니다.
    }
  }, [mood.term])

  function toggleFavorite(track) {
    setFavorites((prev) =>
      prev.some((f) => f.id === track.id)
        ? prev.filter((f) => f.id !== track.id)
        : [...prev, track],
    )
  }

  // 같은 곡을 다시 누르면 멈추고, 다른 곡을 누르면 그 곡으로 바뀝니다.
  function togglePlay(id) {
    setPlayingId((prev) => (prev === id ? null : id))
  }

  const list = showFavorites ? favorites : tracks

  return (
    <div className="app" style={{ '--bg': mood.bg, '--fg': mood.fg }}>
      <header>
        <h1>🎧 무드 뮤직</h1>
        <p>지금 기분을 골라보세요</p>
      </header>

      <div className="moods">
        {MOODS.map((m) => (
          <button
            key={m.id}
            className={m.id === moodId ? 'mood active' : 'mood'}
            onClick={() => {
              setMoodId(m.id)
              setShowFavorites(false)
            }}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      <div className="tabs">
        <button className={!showFavorites ? 'tab active' : 'tab'} onClick={() => setShowFavorites(false)}>
          추천곡
        </button>
        <button className={showFavorites ? 'tab active' : 'tab'} onClick={() => setShowFavorites(true)}>
          즐겨찾기 ({favorites.length})
        </button>
      </div>

      {!showFavorites && loading && <p className="status">불러오는 중...</p>}
      {!showFavorites && error && <p className="status error">{error}</p>}
      {!showFavorites && !loading && !error && tracks.length === 0 && (
        <p className="status">검색 결과가 없어요. 다른 기분을 골라 보세요.</p>
      )}
      {showFavorites && favorites.length === 0 && (
        <p className="status">아직 즐겨찾기한 곡이 없어요. ☆을 눌러 저장해 보세요.</p>
      )}

      <ul className="track-list">
        {list.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isFavorite={favorites.some((f) => f.id === track.id)}
            isPlaying={playingId === track.id}
            onToggleFavorite={toggleFavorite}
            onTogglePlay={togglePlay}
            onEnded={() => setPlayingId(null)}
          />
        ))}
      </ul>

      <footer>음악 데이터: Apple iTunes Search API</footer>
    </div>
  )
}
