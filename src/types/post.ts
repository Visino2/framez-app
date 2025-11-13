// /types/Post.ts
export interface Post {
  id: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  imageUrl?: string;
  createdAt: number;
}
