// ./src/components/main/posts/Posts.jsx
import { Link } from "react-router-dom"
import Author from '../author/Author'
import Category from '../category/Category'
import { PostLink, PostImg, ContentsWrap, PostH3, PostDescription } from './PostsStyle'
// import "./posts.css"

export default function Posts({posts}) {
  return (
    <>
      {posts.map(post => 
            <li key={post.id}>





            </li>
      )}
    </>
  )
}
