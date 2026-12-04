const API_URL = 'https://openlibrary.org/subjects/philosophy.json?limit=30';

export async function fetchPhilosophyBooks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`API isteği başarısız oldu (HTTP ${response.status})`);
  }

  const data = await response.json();
  const works = Array.isArray(data.works) ? data.works : [];

  return works.map((item) => ({
    key: item.key,
    title: item.title || 'İsimsiz Eser',
    author: item.authors?.[0]?.name || 'Bilinmeyen Yazar',
    coverId: item.cover_id || null,
    coverUrl: item.cover_id
      ? `https://covers.openlibrary.org/b/id/${item.cover_id}-M.jpg`
      : null,
    firstPublishYear: item.first_publish_year || null,
    isClassic:
      typeof item.first_publish_year === 'number' &&
      item.first_publish_year < 1950,
    editionCount: item.edition_count ?? 0,
    subjects: Array.isArray(item.subject) ? item.subject.slice(0, 5) : [],
  }));
}
