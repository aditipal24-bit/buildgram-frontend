interface Props {
  image: string;
}

function PostImage({ image }: Props) {
  return (
    <img
      src={image}
      alt="post"
      width="300"
    />
  );
}

export default PostImage;