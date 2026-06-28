import { useState } from "react";
import PostCard from "./components/PostCard";
import { useGetPostsQuery, useNewPostMutation } from "./redux/api";

const App = () => {
  const { isLoading, data } = useGetPostsQuery("");
  const [newPost] = useNewPostMutation();

  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const post: Post = {
      title,
      body,
      userId: Math.random() * 1000,
      id: Math.floor(Math.random() * 1000),
    };

    newPost(post);
    setTitle("");
    setBody("");
  };

  return (
    <div>
      <h1>My App</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          name=""
          id=""
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          name=""
          id=""
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        data?.map((i) => <PostCard key={i.id} post={i} />)
      )}
    </div>
  );
};

export default App;
