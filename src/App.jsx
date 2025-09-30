import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const json = await res.json();
    console.table(json);
    setData(json)
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div>
        {" "}
        <h1>Información</h1>
        {data.map((info) => (
          <div key={info.id}>
            <h3>{info.title}</h3>
            <p>{info.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
