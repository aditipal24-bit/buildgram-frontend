import { mockPosts } from "../data/mockPosts";
import Post from "./Post";

function Feed() {
  return (
    <div>
      {mockPosts.map((post) => (
        <Post
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}

export default Feed;