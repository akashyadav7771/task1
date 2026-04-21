
import { useContext, useState } from 'react'
// import './App.css'
import { PostContext } from './context/Context'
import Card from './components/Card';
import Pagination from './components/Pagination';

function App() {
const {posts , loading , removePost} = useContext(PostContext);

const [page,  setPage]= useState(1);
const perPage = 5;

const start = (page-1)* perPage;
const currentPosts = posts.slice(start, start +perPage);


if (loading) return <h1>Loading...</h1>

  return (
    <div style={{padding:"20px"}}>
      <h2>Posts</h2>
    <div style={style.grid}>
      {currentPosts.map((post)=>(
        <Card key={post.id} post={post} onDelete={removePost} />
      ))}
    </div>

    <Pagination 
    total= {posts.length}
    perPage={perPage}
    currentPage={page}
    setPage={setPage}
    />
    </div>


  )
}

const style = {
  grid: {
    display:"grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap:"15px"
  }
}


export default App
