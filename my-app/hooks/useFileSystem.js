import { useState } from "react";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

export function useFileSystem() {
  const [status, setStatus] = useState("waiting"); 

  const downloadFile = (blob, fileName) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

// generateCSV

  const generateCSV = ({ dataset, fileName }) => {
    try {
      setStatus("waiting");
      if (!dataset || !fileName) throw new Error("Missing dataset or fileName");
      const csvRows = [
        Object.keys(dataset[0]).join(","), // headers
        ...dataset.map(row => Object.values(row).join(","))
      ];
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
      downloadFile(blob, fileName.endsWith(".csv") ? fileName : `${fileName}.csv`);
      setStatus("completed");
    } catch (e) {
      setStatus("failed");
    }
  };

// generatePDF
  const generatePDF = ({ dataset, fileName, template }) => {
    try {
      setStatus("waiting");
      if (!template && !dataset) throw new Error("Either template or dataset required");
      const doc = new jsPDF();
      if (template) {
     
        template(doc, dataset);
      } else {

        const headers = Object.keys(dataset[0]);
        let y = 10;
        doc.text(headers.join(" | "), 10, y);
        y += 10;
        dataset.forEach(row => {
          doc.text(Object.values(row).join(" | "), 10, y);
          y += 10;
        });
      }
      doc.save(fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`);
      setStatus("completed");
    } catch (e) {
      setStatus("failed");
    }
  };

  // generateXLSX
  const generateXLSX = ({ dataset, fileName }) => {
    try {
      setStatus("waiting");
      if (!dataset || !fileName) throw new Error("Missing dataset or fileName");
      const worksheet = XLSX.utils.json_to_sheet(dataset);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      const xlsxBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const blob = new Blob([xlsxBuffer], { type: "application/octet-stream" });
      downloadFile(blob, fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`);
      setStatus("completed");
    } catch (e) {
      setStatus("failed");
    }
  };

  return {
    status,
    generateCSV,
    generatePDF,
    generateXLSX,
  };
}