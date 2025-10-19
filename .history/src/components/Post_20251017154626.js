import React from 'react'
import {useParams} from 'react-router-dom'; 

const Post = ({post}) => {
    const {id} = useParams();
    return (
        <div>
            Post {id}
        </div>
    )
}

export default Post