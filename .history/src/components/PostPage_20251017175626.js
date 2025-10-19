import React from 'react'
import {useParams, Link} from 'react-router-dom';

const PostPage = ({posts, handleDelete}) => {
  const {id} = useParams();
  const post = posts.find((post) => post.id.toString() === id);

  return (
    <main>
        <article className='post'>
          {post && 
            <>
              <h2>{post.title}</h2>
              <p className='postDate'>{post.datetime}</p>
              <p className='postBody'>{post.body}</p>
              <button onClick={() => handleDelete(post.id)}>
                Delete Post
              </button>
            </>
          }
          {!post &&
            <>
              <h2>404 Post Not Found!</h2>
              <p>Well, that's disappointing</p>
              <Link to='/'>Back to Home</Link>
            </>
          }
        </article>
    </main>
  )
}

export default PostPage