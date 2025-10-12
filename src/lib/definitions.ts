export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'admin' | 'user';
  createdAt: string;
};

export type Category = {
  id: string;
  name: string;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  slug: string;
  imageUrl: string;
  imageHint: string;
  category: Category;
  author: User;
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: string;
  content: string;
  author: User;
  postId: string;
  createdAt: string;
};
