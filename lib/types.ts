export type PostType = 'long' | 'short'

export interface Post {
  slug: string
  title: string
  date: string
  tags: string[]
  type: PostType
  description: string
  image?: string
  content: string
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
  tag?: string
}
