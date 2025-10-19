import React from 'react'
import {useParams, Link} from 'react-router-dom';
import Post from './../../.history/src/components/Post_20251016235011';

const PostPage = ({posts, handleDelete}) => {
  const {id} = useParams();
  const post = posts.find((post) => post.id === parseInt(id));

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
        </article>
    </main>
  )
}

export default PostPage