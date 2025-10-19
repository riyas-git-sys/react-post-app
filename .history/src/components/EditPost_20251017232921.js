import React,{useEffect} from 'react'
import { useParams, Link } from 'react-router-dom';

const EditPost = ({posts, handleEdit, editBody, setEditBody, editTitle, setEditTitle}) => {
  const {id} = useParams();
  const post = posts.find((post) => String(post.id) === id);

  useEffect(() => {
    if(post){
      setEditTitle(post.title);
      setEditBody(post.body);
    }
  }, [setEditTitle, setEditBody, post])
  return (
    <main className='NewPost'>
      {editTitle && 
        <>
          <h2>Edit Post</h2>
          <form className='newPostForm' onSubmit={(e) => e.preventDefault()} >
            <label htmlFor='postTitle'>Title:</label>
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
              type='text'
              value={editBody}
              required
              onChange={(e) => setEditBody(e.target.value)}
            />
            <button type='submit' onClick={() => handleEdit(Number(post.id))}>Save</button>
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