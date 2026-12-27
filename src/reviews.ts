export interface Review {
  rating: number
  model: string
  wentWell: string
  wentWrong: string
}
export type Reviews = Record<string, Review>
export const storageKey = 'mg.collection.reviews.v1'

export function parseReviews(text: string): Reviews {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Expected a review collection')
  const reviews: Reviews = Object.create(null)
  for (const [id, value] of Object.entries(data)) {
    const review = value as Review
    if (
      !/^[a-z0-9][a-z0-9_-]*$/i.test(id) ||
      !review ||
      !Number.isInteger(review.rating) ||
      review.rating < 1 ||
      review.rating > 5 ||
      typeof review.model !== 'string' ||
      typeof review.wentWell !== 'string' ||
      typeof review.wentWrong !== 'string'
    ) {
      throw Error('Invalid review')
    }
    const { rating, model, wentWell, wentWrong } = review
    reviews[id] = { rating, model, wentWell, wentWrong }
  }
  return reviews
}

export function readReviews() {
  return parseReviews(localStorage.getItem(storageKey) ?? '{}')
}

export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

export function matches(terms: string[], title: string, path: string, review?: Review) {
  const haystack = normalize([title, path, review?.model, review?.wentWell, review?.wentWrong].join(' '))
  return terms.every((term) => haystack.includes(term))
}
