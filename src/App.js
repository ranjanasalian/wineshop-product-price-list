import { useEffect, useState } from "react";
import "./App.css";
import "./styles/App.css";
import Papa from "papaparse";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const sheetURL =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTMzsJXXAnu0KvA25fDL86-SKZGhw-7nFtB3uuxEddxP36LxhvCmhuAr8wqFVVtns_FUaO1aYuT2Ll-/pub?gid=0&single=true&output=csv";

    fetch(sheetURL)
      .then((res) => res.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setProducts(results.data);
          },
        });
      });
  }, []);

  return (
    <div className="app-container">
      <h1 className="heading">Naveen Wines</h1>
      <h5 className="pricelist">Product List and Pricing</h5>
      <table className="product-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Product Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((row, index) => (
              <tr key={index}>
                <td>{row["No"]}</td>
                <td>{row["Product Name"]}</td>
                <td>{row["Price"]}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">⚠️ No data loaded</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
