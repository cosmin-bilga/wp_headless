import {useState, useEffect } from "react"
import "./blog.css";

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://cosmin-bilga.students-laplateforme.io/blog-cosmin/wp-json/wp/v2/posts')
        .then((res) => {
            if (!res.ok) {
                throw new Error("Network error")
            }
            return res.json()

        })
        .then((json) => {
            setPosts(json);
            setLoading(false);
        })
        .catch((err) => 
        {
            setError(err.message);
            setLoading(false);
        })
    }, [])


    /* const data = await fetch('https://cosmin-bilga.students-laplateforme.io/blog-cosmin/wp-json/wp/v2/posts')
    const posts = await data.json() */

/*     let article_array = [];

    posts.map((post: any) => (
    article_array.push(parse(post.content.rendered))
    ));

    console.log(article_array); */

    return (<ul className="blog-articles">{posts.map((post:any) => (<li key={post.id} className="blog-article">
        <h2 dangerouslySetInnerHTML={{ __html: post.title.rendered}} className="blog-article-title"></h2>
        <div dangerouslySetInnerHTML={{ __html: post.content.rendered}} className="blog-article-content"></div>
        </li>))}</ul>);

 /*  return (<div>{article_array[1]}</div> 
  ); */
}
