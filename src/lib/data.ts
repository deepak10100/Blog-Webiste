import type { User, Category, Post, Comment } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) return { url: 'https://picsum.photos/seed/error/600/400', hint: 'placeholder image' };
  return { url: image.imageUrl, hint: image.imageHint };
}

export const users: User[] = [
  { id: 'user-1', name: 'Alex Doe', email: 'alex@example.com', avatarUrl: getImage('avatar-1').url, role: 'admin', createdAt: '2023-10-01T10:00:00Z' },
  { id: 'user-2', name: 'Brenda Smith', email: 'brenda@example.com', avatarUrl: getImage('avatar-2').url, role: 'user', createdAt: '2023-10-05T12:30:00Z' },
  { id: 'user-3', name: 'Chris Johnson', email: 'chris@example.com', avatarUrl: getImage('avatar-3').url, role: 'user', createdAt: '2023-10-10T15:00:00Z' },
  { id: 'user-4', name: 'Diana Prince', email: 'diana@example.com', avatarUrl: getImage('avatar-4').url, role: 'user', createdAt: '2023-10-12T18:45:00Z' },
];

export const categories: Category[] = [
  { id: 'cat-1', name: 'Adventure' },
  { id: 'cat-2', name: 'City Guides' },
  { id: 'cat-3', name: 'Cuisine' },
  { id: 'cat-4', name: 'Relaxation' },
];

export const posts: Post[] = [
  {
    id: 'post-1',
    title: 'Conquering the Swiss Alps',
    slug: 'conquering-the-swiss-alps',
    content: 'A thrilling journey through the majestic Swiss Alps, with breathtaking views and challenging hikes. This is a must-do for any adventure seeker.',
    imageUrl: getImage('post-1').url,
    imageHint: getImage('post-1').hint,
    category: categories[0],
    author: users[0],
    createdAt: '2023-11-20T14:00:00Z',
    updatedAt: '2023-11-20T14:00:00Z',
  },
  {
    id: 'post-2',
    title: 'A Night in Tokyo: A 24-Hour Guide',
    slug: 'a-night-in-tokyo',
    content: 'From neon-lit streets to serene temples, discover the best of Tokyo in just 24 hours. A whirlwind tour of culture, food, and excitement.',
    imageUrl: getImage('post-2').url,
    imageHint: getImage('post-2').hint,
    category: categories[1],
    author: users[1],
    createdAt: '2023-11-18T11:00:00Z',
    updatedAt: '2023-11-18T11:00:00Z',
  },
  {
    id: 'post-3',
    title: 'Maldives: Finding Paradise on Earth',
    slug: 'maldives-finding-paradise',
    content: 'Relax and unwind in the stunning overwater bungalows of the Maldives. A perfect guide to the most serene and luxurious getaway imaginable.',
    imageUrl: getImage('post-3').url,
    imageHint: getImage('post-3').hint,
    category: categories[3],
    author: users[2],
    createdAt: '2023-11-15T09:30:00Z',
    updatedAt: '2023-11-15T09:30:00Z',
  },
  {
    id: 'post-4',
    title: 'The Lost City: Exploring Angkor Wat',
    slug: 'exploring-angkor-wat',
    content: 'Step back in time and explore the ancient wonders of Angkor Wat in Cambodia. A spiritual and historical journey unlike any other.',
    imageUrl: getImage('post-4').url,
    imageHint: getImage('post-4').hint,
    category: categories[0],
    author: users[3],
    createdAt: '2023-11-12T16:20:00Z',
    updatedAt: '2023-11-12T16:20:00Z',
  },
  {
    id: 'post-5',
    title: 'A Culinary Tour of Marrakech',
    slug: 'culinary-tour-marrakech',
    content: 'Taste the vibrant flavors of Morocco with this culinary tour of Marrakech. From tagine to mint tea, your taste buds are in for a treat.',
    imageUrl: getImage('post-5').url,
    imageHint: getImage('post-5').hint,
    category: categories[2],
    author: users[1],
    createdAt: '2023-11-10T10:00:00Z',
    updatedAt: '2023-11-10T10:00:00Z',
  },
  {
    id: 'post-6',
    title: 'Chicago: The Architectural Marvel',
    slug: 'chicago-architectural-marvel',
    content: 'Discover the iconic skyline and groundbreaking architecture of Chicago. A guide for lovers of design and urban exploration.',
    imageUrl: getImage('post-6').url,
    imageHint: getImage('post-6').hint,
    category: categories[1],
    author: users[0],
    createdAt: '2023-11-08T18:00:00Z',
    updatedAt: '2023-11-08T18:00:00Z',
  },
  {
    id: 'post-7',
    title: 'Parisian Dreams: A Weekend in the City of Light',
    slug: 'parisian-dreams',
    content: 'Experience the romance and charm of Paris. This guide covers everything from the Eiffel Tower to quaint Montmartre cafes.',
    imageUrl: getImage('featured-1').url,
    imageHint: getImage('featured-1').hint,
    category: categories[1],
    author: users[2],
    createdAt: '2023-11-05T13:00:00Z',
    updatedAt: '2023-11-05T13:00:00Z',
  },
    {
    id: 'post-8',
    title: 'Santorini Sunsets: A Greek Odyssey',
    slug: 'santorini-sunsets',
    content: 'Witness the world-famous sunsets of Santorini. A journey through white-washed villages and volcanic beaches.',
    imageUrl: getImage('featured-2').url,
    imageHint: getImage('featured-2').hint,
    category: categories[3],
    author: users[3],
    createdAt: '2023-11-02T19:00:00Z',
    updatedAt: '2023-11-02T19:00:00Z',
  },
  {
    id: 'post-9',
    title: 'Venice by Gondola: Navigating the Canals',
    slug: 'venice-by-gondola',
    content: 'Explore the magical city of Venice from its iconic canals. A romantic and unforgettable experience.',
    imageUrl: getImage('featured-3').url,
    imageHint: getImage('featured-3').hint,
    category: categories[1],
    author: users[0],
    createdAt: '2023-10-30T09:00:00Z',
    updatedAt: '2023-10-30T09:00:00Z',
  },
  {
    id: 'post-10',
    title: 'Chasing the Aurora: A Guide to the Northern Lights',
    slug: 'chasing-the-aurora',
    content: 'A comprehensive guide on where and when to see the magical Northern Lights. A bucket-list adventure for every traveler.',
    imageUrl: getImage('featured-4').url,
    imageHint: getImage('featured-4').hint,
    category: categories[0],
    author: users[1],
    createdAt: '2023-10-28T22:00:00Z',
    updatedAt: '2023-10-28T22:00:00Z',
  },
  {
    id: 'post-11',
    title: 'Walking the Great Wall of China',
    slug: 'walking-the-great-wall',
    content: 'An epic journey along one of the world\'s greatest wonders. Tips and tricks for the best sections to visit.',
    imageUrl: getImage('featured-5').url,
    imageHint: getImage('featured-5').hint,
    category: categories[0],
    author: users[2],
    createdAt: '2023-10-25T08:00:00Z',
    updatedAt: '2023-10-25T08:00:00Z',
  }
];

export const comments: Comment[] = [
    { id: 'comment-1', postId: 'post-1', author: users[1], content: 'This looks incredible! Adding it to my bucket list.', createdAt: '2023-11-21T10:00:00Z' },
    { id: 'comment-2', postId: 'post-1', author: users[2], content: 'Great photos! What camera did you use?', createdAt: '2023-11-21T11:30:00Z' },
    { id: 'comment-3', postId: 'post-2', author: users[0], content: 'Tokyo is my favorite city. You captured its energy perfectly!', createdAt: '2023-11-19T09:00:00Z' },
];
