import { useEffect, useState } from 'react'
import { MOODS } from './moods.js'
import { searchTracks } from './api.js'
import TrackCard from './components/TrackCard.jsx'
import Settings from './components/Settings.jsx'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [playlistOpen, setPlaylistOpen] = useState(false)
  // 테마: 'dark' | 'light' | 'auto' (설정은 LocalStorage의 theme 키에 저장)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'auto')
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  const mood = MOODS.find((m) => m.id === moodId)

  // 즐겨찾기가 바뀔 때마다 LocalStorage에 저장합니다.
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // 테마 값을 저장하고, 자동 모드일 때 기기 설정이 바뀌면 따라갑니다.
  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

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
  // 미리 듣기를 누르면 재생 목록 패널도 함께 엽니다.
  function togglePlay(id) {
    setPlayingId((prev) => (prev === id ? null : id))
    setPlaylistOpen(true)
  }

  const list = showFavorites ? favorites : tracks
  const resolvedTheme = theme === 'auto' ? (systemDark ? 'dark' : 'light') : theme

  return (
    <div
      className={playlistOpen ? 'app has-playlist' : 'app'}
      data-theme={resolvedTheme}
      style={{ '--hero': mood.hero, '--accent': mood.accent }}
    >
      <header className="topbar">
        <div className="brand">
          <img src="./favicon.svg" alt="" className="logo" />
          Mood Music
        </div>
        <nav className="nav">
          <button className={!showFavorites ? 'nav-btn active' : 'nav-btn'} onClick={() => { setShowFavorites(false); setShowSettings(false) }}>
            🏠 홈
          </button>
          <button className={showFavorites ? 'nav-btn active' : 'nav-btn'} onClick={() => { setShowFavorites(true); setShowSettings(false) }}>
            ♡ 내 음악 ({favorites.length})
          </button>
        </nav>
        <div className="menu-wrap">
          <button className="burger" aria-label="메뉴 열기" onClick={() => setMenuOpen((v) => !v)}>
            ☰
          </button>
          {menuOpen && (
            <div className="menu">
              <button onClick={() => { setShowSettings(true); setMenuOpen(false) }}>⚙️ 설정</button>
              <button onClick={() => { setPlaylistOpen((v) => !v); setMenuOpen(false) }}>🎵 재생 목록</button>
            </div>
          )}
        </div>
      </header>

      {showSettings ? (
        <Settings theme={theme} onChange={setTheme} />
      ) : (
        <>
      <section className="hero">
        <p className="hero-sub">지금 이 기분에 딱 맞는</p>
        <h2>{mood.heading}</h2>
        <div className="now-card">
          <span className="now-emoji">{mood.emoji}</span>
          <div>
            <small>지금 기분</small>
            <strong>{mood.label}</strong>
          </div>
        </div>
      </section>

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
            <span className="mood-emoji">{m.emoji}</span>
            {m.label}
          </button>
        ))}
      </div>

      <div className="section-head">
        <h3>{showFavorites ? '내 음악' : '추천 음악'}</h3>
        {!showFavorites && <small>{tracks.length}곡</small>}
      </div>

      {!showFavorites && loading && <p className="status">불러오는 중...</p>}
      {!showFavorites && error && <p className="status error">{error}</p>}
      {!showFavorites && !loading && !error && tracks.length === 0 && (
        <p className="status">검색 결과가 없어요. 다른 기분을 골라 보세요.</p>
      )}
      {showFavorites && favorites.length === 0 && (
        <p className="status">아직 즐겨찾기한 곡이 없어요. ♡를 눌러 저장해 보세요.</p>
      )}

      {playlistOpen && (
        <section className="playlist">
          <div className="playlist-head">
            <strong>🎵 재생 목록</strong>
            <button className="close" onClick={() => setPlaylistOpen(false)}>닫기</button>
          </div>
          <ol>
            {list.map((t) => (
              <li key={t.id}>
                <button
                  className={playingId === t.id ? 'pl-item current' : 'pl-item'}
                  disabled={!t.previewUrl}
                  onClick={() => togglePlay(t.id)}
                >
                  {playingId === t.id ? '⏸ ' : '▶ '}
                  {t.title}
                  <span>{t.artist}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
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

        </>
      )}

      <footer>음악 데이터: Apple iTunes Search API</footer>
    </div>
  )
}
