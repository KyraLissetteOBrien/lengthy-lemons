// These types match the DTOs returned by my API.

export interface Genre {
  id: number
  title: string
}

export interface AudienceRating {
  id: number
  title: string
}

export interface Movie {
  id: number
  title: string
  description: string
  runtime: number // hours
  synopsis: string
  releaseDate: string 
  funFact: string
  directors: string
  imageUrl: string
  createdDate: string
  genre: Genre
  audienceRating: AudienceRating
}