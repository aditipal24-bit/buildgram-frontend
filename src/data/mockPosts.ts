import type { PostType, User } from "../types/post";

const userAditi: User = {
  id: "user_1",
  username: "aditi",
  avatarUrl: "https://i.pravatar.cc/150?img=1",
  bio: "BSBE @ IIT Kanpur",
  followerCount: 1200,
  postCount: 12,
};

const userRahul: User = {
  id: "user_2",
  username: "rahul",
  avatarUrl: "https://i.pravatar.cc/150?img=2",
  bio: "Frontend Developer",
  followerCount: 900,
  postCount: 8,
};

const userPriya: User = {
  id: "user_3",
  username: "priya",
  avatarUrl: "https://i.pravatar.cc/150?img=3",
  bio: "Traveller",
  followerCount: 500,
  postCount: 5,
};

export const mockPosts: PostType[] = [
  {
    id: "post_1",
    user: userAditi,
    imageUrl: "https://picsum.photos/seed/post1/600/600",
    caption: "Beautiful day",
    likes: 120,
    timestamp: "2 hours ago",

    comments: [
      {
        id: "comment_1",
        user: userRahul,
        text: "Amazing!",
        timestamp: "1 hour ago",
      },
    ],
  },

  {
    id: "post_2",
    user: userRahul,
    imageUrl: "https://picsum.photos/seed/post2/600/600",
    caption: "Coffee Time",
    likes: 98,
    timestamp: "4 hours ago",

    comments: [
      {
        id: "comment_2",
        user: userPriya,
        text: "Looks great!",
        timestamp: "2 hours ago",
      },
    ],
  },

  {
    id: "post_3",
    user: userPriya,
    imageUrl: "https://picsum.photos/seed/post3/600/600",
    caption: "Travel memories",
    likes: 200,
    timestamp: "1 day ago",

    comments: [],
  },
];

export const currentUser: User = {
  id: "user_me",
  username: "my_account",
  avatarUrl: "https://i.pravatar.cc/150?img=5",
};