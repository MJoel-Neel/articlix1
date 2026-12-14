export interface ArticleItem {
  userId: number
  id: number
  title: string
  body: string
  status: boolean
}

export type Theme = 'light' | 'dark'