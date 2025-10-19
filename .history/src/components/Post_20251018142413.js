import React from 'react' 
import { Link } from 'react-router-dom'

const Post = ({post}) => {
    return (
        <article className='post'>
            <Link to={`/post/${post.id}`}>
                <h2>{post.title}</h2>
                {post.updatedAt &&
                    <p className='postDate'><span>Last Update: </span>{post.updatedAt.split('-')[0]}</p>
                }
                <p className='postBody'>{
                    (post.body).length <= 25 ? post.body : `${(post.body).slice(0, 25)}...`    
                }</p>
                {post.createdAt &&
                    <div>
                        <p>Posted On: {post.createdAt.split('-')[0]}</p>
                        <p>At: {post.createdAt.split('-')[1]}</p>
                    </div>
                }
                
            </Link>
        </article>
    )
}

export default Post