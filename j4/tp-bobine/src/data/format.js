export const formatDuration = (minutes) =>
  `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`

export const imageUrl = (id, size) => `${import.meta.env.BASE_URL}posters/${id}-${size}.webp`
