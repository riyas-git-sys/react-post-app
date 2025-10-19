import React, { useContext } from 'react'
import {useParams, Link} from 'react-router-dom';
import {DataContext} from '../context/DataContext';

const PostPage = () => {
  const {posts, handleDelete} = useContext(DataContext);

  const {id} = useParams();
  const post = posts.find((post) => Number(post.id) === Number(id));

  return (
    <main className='PostPage'>
        <article className='post'>
          {post && 
            <>
              <h2>{post.title}</h2>
              {post.updatedAt &&
                <div>
                  <p className='postDate'>Last Update: {post.updatedAt.split('-')[0]}</p>
                  <p className='postDate'>At: {post.updatedAt.split('-')[1]}</p>
                </div>
              }
              <p className='postBody'>{post.body}</p>
              {post.createdAt &&
                <div>
                  <p>Posted On: {post.createdAt.split('-')[0]}</p>
                  <p>At: {post.createdAt.split('-')[1]}</p>
                </div>
              }
              
              <Link to={`/edit/${post.id}`}><button className='editButton'>Edit Post</button></Link>
              <button onClick={(id) => handleDelete(post.id)} className='deleteButton'>
                Delete Post
              </button>
            </>
          }
          {!post &&
            <>
              <h2>404 Post Not Found!</h2>
              <p>Well, that's disappointing</p>
              <h2><Link to='/'>Back to Home</Link></h2>
            </>
          }
        </article>
    </main>
  )
}

export default PostPage