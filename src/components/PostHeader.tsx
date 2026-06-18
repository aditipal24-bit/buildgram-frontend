import { Link } from "react-router-dom";

import type { User } from "../types/post";

interface Props {
  user: User;
}

function PostHeader({ user }: Props) {
  return (
    <div className="post-header">
      <img
        src={user.avatarUrl}
        width="40"
      />

      <Link to={`/profile/${user.username}`}>
        <h3>{user.username}</h3>
      </Link>
    </div>
  );
}

export default PostHeader;