import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./blog.css";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  let params = useParams();

  let URL = "";

  if (params.id)
    URL =
      "https://cosmin-bilga.students-laplateforme.io/blog-cosmin/wp-json/wp/v2/posts/" +
      params.id;
  else
    URL =
      "https://cosmin-bilga.students-laplateforme.io/blog-cosmin/wp-json/wp/v2/posts";

  useEffect(() => {
    fetch(URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network error");
        }
        return res.json();
      })
      .then((json) => {
        setPosts(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (Array.isArray(posts)) {
    return (
      <ul className="blog-articles">
        {posts.map((post) => (
          <li key={post.id} className="blog-article">
            <a href={"/blog/" + post.id}>
              <h2
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                className="blog-article-title"
              ></h2>
            </a>
            <div
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
              className="blog-article-content"
            ></div>
          </li>
        ))}
      </ul>
    );
  } else {
    return (
      <ul className="blog-articles">
        <li key={posts.id} className="blog-article">
          <h2
            dangerouslySetInnerHTML={{ __html: posts.title.rendered }}
            className="blog-article-title"
          ></h2>
          <div
            dangerouslySetInnerHTML={{ __html: posts.content.rendered }}
            className="blog-article-content"
          ></div>
        </li>
      </ul>
    );
  }
  /*  return (<div>{article_array[1]}</div> 
  ); */
}
