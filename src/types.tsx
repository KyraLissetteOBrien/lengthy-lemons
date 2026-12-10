// These types match the DTOs returned by my API.

export interface Genre {
  id: number
  title: string
}

export interface AudienceRating {
  id: number
  title: string
}

export interface User {
  name: string
}

export interface Review {
  id: number
  movieId: number
  description: string
  rating: number
  isPublished: boolean
  createdDate: string 
  user: User | null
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
  averageRating: number | null
  reviews?: Review[]
  genre: Genre
  audienceRating: AudienceRating
}