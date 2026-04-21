import React from 'react'

const Pagination = ({total, perPage, currentPage, setPage}) => {
    const totalPages = Math.ceil(total/perPage);
  return (
    <div style={{marginTop: "30ox"}}>
        {[...Array(totalPages)].map((_, i)=> (
            <button 
            key={i}
            onClick={()=>setPage(i+1)}
            style={{
                margin:"5px",
                background:currentPage === i + 1 ? "black" : "gray",
                color:"white",
            }}
            >
                {i+1}
            </button>
        ))}

    </div>
  )
}

export default Pagination