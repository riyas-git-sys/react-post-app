import React from 'react'

const EditPost = () => {
  return (
    <main className='NewPost'>
      {editTitle && 
        <>
          <h2>Edit Post</h2>
          <form className='newPostForm' onSubmit={handleSubmit} >
            <label htmlFor='postTitle'>Title:</label>
            <input
              id='postTitle'
              type='text'
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <label htmlFor='postBody'>Body:</label>
            <textarea
              id='postBody'
              type='text'
              required
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
            />
        </>
      }
    </main>
  )
}

export default EditPost