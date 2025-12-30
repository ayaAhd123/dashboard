import React, { useState } from "react";
import { FaHome } from "react-icons/fa";
import { CiDesktop } from "react-icons/ci";

function EmployeeCard({ nom, poste, photo, departement }) {
  const [isRemote, setIsRemote] = useState(false);
  const changerStatut = () => setIsRemote(!isRemote);

  return (
    <div className="employee-card">
      <img src={photo} alt={nom} />
      <h1>{nom}</h1>
      <p>{poste}</p>
      <p>{departement}</p>

      <span className="status-icon">
        {isRemote ? (
          <>
            <FaHome title="Télétravail" /> <span> Télétravail</span>
          </>
        ) : (
          <>
            <CiDesktop title="Bureau" /> <span> Bureau</span>
          </>
        )}
      </span>

      <button onClick={changerStatut}>Changer le statut</button>
    </div>
  );
}

export default EmployeeCard;
