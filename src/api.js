// iTunes Search API로 노래를 검색합니다. 별도 API 키가 필요 없어요.
export async function searchTracks(term) {
  const url =
    'https://itunes.apple.com/search?' +
    new URLSearchParams({
      term,
      media: 'music',
      entity: 'song',
      limit: '20',
      country: 'KR',
    })

  const res = await fetch(url)
  if (!res.ok) throw new Error('검색에 실패했어요.')

  const data = await res.json()

  // API 응답에서 화면에 필요한 값만 골라 정리합니다.
  return data.results.map((t) => ({
    id: t.trackId,
    title: t.trackName,
    artist: t.artistName,
    image: t.artworkUrl100?.replace('100x100bb', '300x300bb'), // 큰 이미지로 바꾸기
    previewUrl: t.previewUrl, // 30초 미리 듣기 주소
  }))
}
