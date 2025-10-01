import { useState, useEffect } from "react";

function App() {
  
  const [data, setData] = useState([])
  
  const fetchData = async ()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const json = await res.json();
    // console.table(json)
    setData(json)
  }

  useEffect(()=>{
    fetchData();
  },[])
  
  return <>
    {data.map(({id, title, body})=>(
      <div key={id}>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    ))}
  </>;
}

export default App;
