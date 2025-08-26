import { useEffect, useState } from 'react';
import './App.css';
import axios from "axios"

function App() {
  const [allData, setData] = useState([]);

  const data = async() =>{
    try {
      const res = await axios.get("https://rickandmortyapi.com/api/character");
      setData(res.data.results);
    } catch (error) {
      if (error) console.log(error);
    }
  }

  useEffect(() => {
    data();
  }, []);
  
  console.log(allData)

  return (
    <div>
     {allData.map((dt) => (
      <div key={dt.id}>
        <img src={dt.image} alt={dt.name} />
        <h4>Name: {dt.name}</h4>
        <h4>Gender: {dt.gender}</h4>
      </div>
     ))}
    </div>
  );
}

export default App;
