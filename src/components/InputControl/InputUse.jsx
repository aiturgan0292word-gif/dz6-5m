import { useState, useEffect } from "react";
import axios from "axios";

const InputUse = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://dummyjson.com/posts"
      );

      setPosts(response.data.posts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("Заполните все поля!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://dummyjson.com/posts/add",
        {
          title,
          body,
          userId: 1,
        }
      );

      setPosts([response.data, ...posts]);

      alert("Пост успешно добавлен!");

      setTitle("");
      setBody("");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div>
      <h1>Посты</h1>

      <form onSubmit={addPost}>
        <input
          type="text"
          placeholder="Введите заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Введите текст поста"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Отправка..." : "Отправить"}
        </button>
      </form>

      {loading && <h2>Loading...</h2>}

      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <button onClick={() => deletePost(post.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
};

export default InputUse;