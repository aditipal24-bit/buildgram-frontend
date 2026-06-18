import { useState } from "react";
import type { PostType, Comment } from "../types/post";

import PostHeader from "./PostHeader";
import PostImage from "./PostImage";
import PostActions from "./PostActions";
import PostComments from "./PostComments";

interface Props {
  post: PostType;
}

function Post({ post }: Props) {
  const [isLiked, setIsLiked] = useState<boolean>(false);

  const [likeCount, setLikeCount] = useState<number>(post.likes);

  const [isSaved, setIsSaved] = useState<boolean>(false);

  const [comments, setComments] = useState<Comment[]>(post.comments);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }

    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleAddComment = (text: string) => {
    if (!text.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),

      user: {
        id: "user_me",
        username: "my_account",
        avatarUrl: "https://i.pravatar.cc/150?img=5",
      },

      text,
      timestamp: "Just now",
    };

    setComments([...comments, newComment]);
  };

  return (
    <div className="post">
      <PostHeader user={post.user} />

      <PostImage image={post.imageUrl} />

      <PostActions
        isLiked={isLiked}
        likeCount={likeCount}
        isSaved={isSaved}
        onLike={handleLike}
        onSave={handleSave}
      />

      <p>{post.caption}</p>

      <PostComments
        comments={comments}
        onAddComment={handleAddComment}
      />
    </div>
  );
}

export default Post;