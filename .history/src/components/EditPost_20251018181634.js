import React,{useContext, useEffect} from 'react'
import { useParams, Link } from 'react-router-dom';
import {DataContext} from '../context/DataContext';

const EditPost = () => {
  const {posts, handleEdit, editBody, setEditBody, editTitle, setEditTitle} = useContext(DataContext);
  const {id} = useParams();
  const post = posts.find((post) => String(post.id) === id);

  useEffect(() => {
    if(post){
      setEditTitle(post.title);
      setEditBody(post.body);
      console.log(typeof post.id)
    }
  }, [setEditBody, setEditTitle, post])
  return (
    <main className='NewPost'>
      {editTitle && 
        <>
          <h2>Edit Post</h2>
          <form className='newPostForm' onSubmit={(e) => e.preventDefault()} >
            <label htmlFor='postTitle'>Post:</label>
            <input
              id='postTitle'
              type='text'
              value={editTitle}
              required
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <label htmlFor='postBody'>Body:</label>
            <textarea
              id='postBody'
              value={editBody}
              required
              onChange={(e) => setEditBody(e.target.value)}
            />
            <button type='submit' onClick={() => handleEdit(post)}>Save</button>
          </form>
        </>
      }
      {!editTitle && 
        <>
          <h2>Post Not Found</h2>
          <p>The post you're looking for doesn't exist. Please check the URL and try again.</p>
          <Link to='/'>Back to Home</Link>
        </>
      }
    </main>
  )
}

export default EditPost