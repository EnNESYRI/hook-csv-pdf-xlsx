import React from "react";
import { useFileSystem } from "../hooks/useFileSystem";

const HomePage: React.FC = () => {
  const { isWaiting, isCompleted, isFailed, generateCSV, generatePDF, generateXLSX } = useFileSystem();

  const dataset = [
    { name: "Duhan", age: 25, city: "Istanbul" },
    { name: "David", age: 30, city: "Ankara" },
    { name: "Isa", age: 28, city: "Izmir" }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Dosya İndirme Örneği</h1>

      
      <p>
        Status:{" "}
        {isWaiting ? "Waiting" : isCompleted ? "Completed" : isFailed ? "Failed" : "Idle"}
      </p>

   
      <button onClick={() => generateCSV({ dataset, fileName: "veriler.csv" })}>
        CSV Oluştur
      </button>

 
      <button onClick={() => generateXLSX({ dataset, fileName: "veriler.xlsx" })}>
        XLSX Oluştur
      </button>

    
      <button onClick={() => generatePDF({ dataset, fileName: "veriler.pdf" })}>
        PDF Oluştur
      </button>
    </div>
  );
};

export default HomePage;