interface Props {
  isLiked: boolean;
  likeCount: number;
  isSaved: boolean;

  onLike: () => void;
  onSave: () => void;
}

function PostActions({
  isLiked,
  likeCount,
  isSaved,
  onLike,
  onSave,
}: Props) {
  return (
    <div>
      <button onClick={onLike}>
        {isLiked ? "❤️" : "🤍"}
      </button>

      <span>{likeCount} likes</span>

      💬 📤

      <button onClick={onSave}>
        {isSaved ? "🔖" : "📑"}
      </button>
    </div>
  );
}

export default PostActions;