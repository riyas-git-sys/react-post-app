import React from 'react' 

const Post = ({post}) => {
    return (
        <article className='post'>
            <h2>{post.title}</h2>
            <p className='postDate'>{post.datetime}</p>
            <p className='postBody'>{
                (post.body).length <= 25 ? post.body : `${(post.body).slice(0, 25)}...`    
            }</p>
            <p>Posted On: {post.datetime.split('-')[0]}</p>
            <p>At: {post.datetime.split('-')[1]}</p>
        </article>
    )
}

export default Post