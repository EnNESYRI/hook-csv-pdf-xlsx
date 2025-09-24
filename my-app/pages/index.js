import { useFileSystem } from "../hooks/useFileSystem";

export default function Home() {
  const { status, generateCSV, generatePDF, generateXLSX } = useFileSystem();

  const dataset = [
    { name: "Ahmet", age: 25, city: "İstanbul" },
    { name: "Ayşe", age: 30, city: "Ankara" },
    { name: "Mehmet", age: 28, city: "İzmir" }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Dosya İndirme Örneği</h1>
      <p>Status: {status}</p>

      <button onClick={() => generateCSV({ dataset, fileName: "veriler.csv" })}>
        CSV Oluştur
      </button>

      <button onClick={() => generateXLSX({ dataset, fileName: "veriler.xlsx" })}>
        XLSX Oluştur
      </button>

      <button
        onClick={() =>
          generatePDF({
            dataset,
            fileName: "veriler.pdf",
          })
        }
      >
        PDF Oluştur
      </button>
    </div>
  );
}