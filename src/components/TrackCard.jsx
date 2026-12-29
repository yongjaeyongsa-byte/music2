import { useEffect, useRef } from 'react'

export default function TrackCard({
  track,
  isFavorite,
  isPlaying,
  onToggleFavorite,
  onTogglePlay,
  onEnded,
}) {
  const audioRef = useRef(null)

  // isPlaying 값에 맞춰 실제 <audio>를 재생하거나 멈춥니다.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.play().catch(() => {}) // 브라우저가 막아도 앱이 멈추지 않게 합니다.
    } else {
      audio.pause()
    }
  }, [isPlaying])

  return (
    <li className="track">
      {track.image ? (
        <img src={track.image} alt={`${track.title} 앨범 이미지`} />
      ) : (
        <div className="no-image">🎵</div>
      )}

      <div className="info">
        <strong>{track.title}</strong>
        <span>{track.artist}</span>
        <button
          className="play"
          disabled={!track.previewUrl}
          onClick={() => onTogglePlay(track.id)}
        >
          {isPlaying ? '⏸ 멈춤' : '▶ 미리 듣기'}
        </button>
        <audio ref={audioRef} src={track.previewUrl} preload="none" onEnded={onEnded} />
      </div>

      <button
        className="fav"
        aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        onClick={() => onToggleFavorite(track)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </li>
  )
}
