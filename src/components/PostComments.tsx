import { useState } from "react";
import type { Comment } from "../types/post";

interface Props {
  comments: Comment[];
  onAddComment: (text: string) => void;
}

function PostComments({
  comments,
  onAddComment,
}: Props) {
  const [inputText, setInputText] =
    useState<string>("");

  const handleSubmit = () => {
    if (!inputText.trim()) return;

    onAddComment(inputText);

    setInputText("");
  };

  return (
    <div>
      {comments.map((comment) => (
        <p key={comment.id}>
          <b>{comment.user.username}</b>{" "}
          {comment.text}
        </p>
      ))}

      <input
        value={inputText}
        onChange={(e) =>
          setInputText(e.target.value)
        }
        placeholder="Add a comment..."
      />

      <button onClick={handleSubmit}>
        Post
      </button>
    </div>
  );
}

export default PostComments;