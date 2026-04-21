import React from 'react'

const Card = ({post, onDelete}) => {
  return (
    <div style={style.card}>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
        <button onClick={()=> onDelete(post.id)} style={style.btn}> remove </button>
    </div>
  )
}
const style = {
    card: {
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "10px",
        position: "relative",
    },
    btn:{
        position: "absolute",
        top:5,
        right:5,
        cursor: "pointer",
    },
    
}

export default Card