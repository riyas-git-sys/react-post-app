import React from 'react'
import {useParams} from 'react-router-dom'; 

const Post = (props) => {
    const post = props.post;
    const {id} = useParams();
    return (
        <div>
            Post {id}
        </div>
    )
}

export default Post