// 설정 화면: 다크 / 밝은 / 자동 중 하나를 고릅니다.
const OPTIONS = [
  { id: 'dark', label: '🌙 다크 모드' },
  { id: 'light', label: '☀️ 밝은 모드' },
  { id: 'auto', label: '🖥 자동 모드 (기기 설정 따르기)' },
]

export default function Settings({ theme, onChange }) {
  return (
    <section className="settings">
      <h3>설정</h3>
      <p className="settings-desc">화면 색상을 고르세요.</p>
      <div className="theme-options">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            className={theme === o.id ? 'theme-btn active' : 'theme-btn'}
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </section>
  )
}
