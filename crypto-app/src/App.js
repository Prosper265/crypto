import { useEffect, useState } from 'react';
import './App.css';
import axios from "axios"

function App() {
  const [allData, setData] = useState([]);
  const [info, setInfo] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);

  const data = async() =>{
    try {
      const res = await axios.get(`https://rickandmortyapi.com/api/character/?page=${pageNumber}`);
      setData(res.data.results);
      setInfo(res.data.info);
      console.log(res.data)
    } catch (error) {
      if (error) console.log(error);
    }
  }

  useEffect(() => {
    data();
  }, []);
  
  console.log(allData)

  return (
    <div className='app'>
      <h2 className='page_title'>Rick and Morty Characters</h2>
     <div className='container'>
      {allData.map((dt) => (
        <div className="profile" key={dt.id}>
          <img src={dt.image} alt={dt.name} />
          <h4>Name: <span style={
            {color: "pink"}
          }>{dt.name}</span></h4>
          <h4 className='gender'><span style={
            {color: "red"}
          }>{dt.gender}</span></h4>
        </div>
      ))}
      </div>
      <div className='pagination'>
        <button onClick={() => setPageNumber(pageNumber - 1)} disabled={pageNumber === 1}>Prev</button>
        <span>{pageNumber}</span>
        <button onClick={() => setPageNumber(pageNumber + 1)} disabled={pageNumber === info.pages}>Next</button>
      </div>
    </div>
  );
}

export default App;
