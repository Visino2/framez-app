import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

export interface Post {
  id: string;
  userId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  imageUrl?: string;
  createdAt: number;
}

interface PostsState {
  posts: Post[];
  isLoading: boolean;
  createPost: (userId: string, authorName: string, authorAvatar: string | undefined, content: string, imageUrl?: string) => Promise<void>;
  loadPosts: () => Promise<void>;
  getUserPosts: (userId: string) => Post[];
  deletePost: (postId: string) => Promise<void>;
}

const POSTS_KEY = 'framez_posts';

export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  isLoading: false,

  createPost: async (userId, authorName, authorAvatar, content, imageUrl) => {
    try {
      const newPost: Post = {
        id: `post_${Date.now()}`,
        userId,
        authorName,
        authorAvatar,
        content,
        imageUrl,
        createdAt: Date.now(),
      };

      const posts = [...get().posts, newPost];
      await SecureStore.setItemAsync(POSTS_KEY, JSON.stringify(posts));
      set({ posts });
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  loadPosts: async () => {
    try {
      set({ isLoading: true });
      const postsJson = await SecureStore.getItemAsync(POSTS_KEY);
      const posts = postsJson ? JSON.parse(postsJson) : [];
      set({ posts: posts.sort((a: Post, b: Post) => b.createdAt - a.createdAt), isLoading: false });
    } catch (error) {
      console.error('Error loading posts:', error);
      set({ isLoading: false });
    }
  },

  getUserPosts: (userId: string) => {
    return get().posts.filter(post => post.userId === userId);
  },

  deletePost: async (postId: string) => {
    try {
      const posts = get().posts.filter(post => post.id !== postId);
      await SecureStore.setItemAsync(POSTS_KEY, JSON.stringify(posts));
      set({ posts });
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  },
}));