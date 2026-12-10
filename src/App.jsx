import { useState } from "react";
import * as XLSX from "xlsx";

function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  async function handleFileUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();

      const workbook = XLSX.read(buffer, {
        type: "array",
        cellDates: true,
      });

      // Find the first non-empty worksheet
      const sheetName = workbook.SheetNames.find(
        (name) => workbook.Sheets[name]["!ref"],
      );

      if (!sheetName) {
        throw new Error("No data found in workbook");
      }

      const worksheet = workbook.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json(worksheet, { defval: null });

      if (!rows.length) {
        throw new Error("The worksheet contains no records");
      }

      setData(rows);
      setFileName(file.name);
      setError("");
    } catch (err) {
      setError("Unable to read file: " + err.message);
      setData([]);
    }
  }

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>SID Traffic Dashboard</h1>

      <p>Upload your traffic monitoring data.</p>

      <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileUpload} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data.length > 0 && (
        <>
          <h2>Upload successful</h2>

          <p>File: {fileName}</p>

          <p>Records loaded: {data.length}</p>

          <h3>Column names</h3>

          <ul>
            {Object.keys(data[0]).map((column) => (
              <li key={column}>{column}</li>
            ))}
          </ul>

          <h3>Data preview</h3>

          <pre>{JSON.stringify(data.slice(0, 5), null, 2)}</pre>
        </>
      )}
    </div>
  );
}

export default App;
