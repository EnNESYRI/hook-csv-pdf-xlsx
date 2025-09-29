import { useState } from "react";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";



export interface DatasetRow {
  [key: string]: string | number | boolean;
}

export interface GenerateFileResult {
  url: string;
  fileName: string;
}

export interface GenerateCSVProps {
  dataset: DatasetRow[];
  fileName: string;
}

export interface GeneratePDFProps {
  dataset?: DatasetRow[];
  fileName: string;
  template?: (doc: jsPDF, dataset?: DatasetRow[]) => void;
}

export interface GenerateXLSXProps {
  dataset: DatasetRow[];
  fileName: string;
}



export function useFileSystem() {
  const [isWaiting, setIsWaiting] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isFailed, setIsFailed] = useState<boolean>(false);


  const createPublicURL = (blob: Blob): string => {
    return URL.createObjectURL(blob);
  };

  const generateCSV = ({ dataset, fileName }: GenerateCSVProps): GenerateFileResult | void => {
    try {
      setIsWaiting(true);
      setIsCompleted(false);
      setIsFailed(false);

      if (!dataset || !fileName) throw new Error("Missing dataset or fileName");

      const csvRows = [
        Object.keys(dataset[0]).join(","), 
        ...dataset.map(row => Object.values(row).join(","))
      ];
      const csvContent = csvRows.join("\n");
      const blob = new Blob([csvContent], { type: "text/csv" });

      const url = createPublicURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = fileName.endsWith(".csv") ? fileName : `${fileName}.csv`;
      a.click();

      setIsWaiting(false);
      setIsCompleted(true);

      return { url, fileName: fileName.endsWith(".csv") ? fileName : `${fileName}.csv` };
    } catch (e) {
      setIsWaiting(false);
      setIsFailed(true);
    }
  };


  const generatePDF = ({ dataset, fileName, template }: GeneratePDFProps): GenerateFileResult | void => {
    try {
      setIsWaiting(true);
      setIsCompleted(false);
      setIsFailed(false);

      if (!template && !dataset) throw new Error("Either template or dataset required");

      const doc = new jsPDF();

      if (template) {
        template(doc, dataset);
      } else if (dataset) {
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

      setIsWaiting(false);
      setIsCompleted(true);
    } catch (e) {
      setIsWaiting(false);
      setIsFailed(true);
    }
  };

 
  const generateXLSX = ({ dataset, fileName }: GenerateXLSXProps): GenerateFileResult | void => {
    try {
      setIsWaiting(true);
      setIsCompleted(false);
      setIsFailed(false);

      if (!dataset || !fileName) throw new Error("Missing dataset or fileName");

      const worksheet = XLSX.utils.json_to_sheet(dataset);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      const xlsxBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const blob = new Blob([xlsxBuffer], { type: "application/octet-stream" });

      const url = createPublicURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`;
      a.click();

      setIsWaiting(false);
      setIsCompleted(true);

      return { url, fileName: fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx` };
    } catch (e) {
      setIsWaiting(false);
      setIsFailed(true);
    }
  };

 
  return {
    isWaiting,
    isCompleted,
    isFailed,
    generateCSV,
    generatePDF,
    generateXLSX
  };
}