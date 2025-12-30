import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/header.jsx";
import EmployeeCard from "./components/EmployeCard.jsx";
import "./app.css"

function App() {
  const titre = "Bienvenue sur le dashboard";
  const dateJour = new Date().toLocaleDateString();

  const [employeData, setEmployeData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search,setSearch]= useState("")

  useEffect(() => {
    setTimeout(() => {
      
    
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        // Adapter les données pour correspondre à EmployeeCard
        const data = response.data.map(user => ({
          id: user.id,
          nom: user.name,
          poste: user.username,
          departement: user.company.name,
          photo: "https://via.placeholder.com/100"
        }));
        setEmployeData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
      }, 2000);
  }, []); 
const filtererEmployr = employeData.filter((emp)=>
emp.nom.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
      <div className="header">
        <Header />
        <h1>{titre}</h1>
        <p>{dateJour}</p>
      </div>
            <input
  type="text"
  className="search-input"
  placeholder="Rechercher"
  onChange={(e) => setSearch(e.target.value)}
/>

      <div className="cards">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          filtererEmployr.map((emp) => (
            <EmployeeCard
              key={emp.id}
              nom={emp.nom}
              poste={emp.poste}
              departement={emp.departement}
              photo={emp.photo}
            />
          ))
        )}
      </div>
      <div>
  

      </div>
    </>
  );
}

export default App;
