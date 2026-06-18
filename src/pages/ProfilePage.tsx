import { useParams, Link } from "react-router-dom";
import { mockPosts } from "../data/mockPosts";

function ProfilePage() {
  const { username } = useParams();

  const userPosts = mockPosts.filter(
    (post) => post.user.username === username
  );

  if (userPosts.length === 0) {
    return <h2>User not found</h2>;
  }

  const user = userPosts[0].user;

  return (
    <div className="profile">
      <img
        src={user.avatarUrl}
        width="100"
        height="100"
       />

      <h2>{user.username}</h2>

      <p>{user.bio}</p>

      <h3>Posts</h3>

      <div className="profile-posts">
      {userPosts.map((post) => (
    <img
      key={post.id}
      src={post.imageUrl}
      width="150"
    />
  ))}
</div>

      <br />

      <Link to="/">Back to Feed</Link>
    </div>
  );
}

export default ProfilePage;