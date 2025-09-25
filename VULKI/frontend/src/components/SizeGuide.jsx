import { useState } from "react";

export default function SizeGuide({ isOpen, onClose }) {
  if (!isOpen) return null;

  const sizeChart = {
    "Tee/Top": {
      "XS": { "Chest": "66-71", "Length": "66" },
      "S": { "Chest": "71-76", "Length": "68" },
      "M": { "Chest": "76-81", "Length": "70" },
      "L": { "Chest": "81-86", "Length": "72" },
      "XL": { "Chest": "86-91", "Length": "74" }
    },
    "Bottoms": {
      "XS": { "Waist": "61-66", "Inseam": "76" },
      "S": { "Waist": "66-71", "Inseam": "78" },
      "M": { "Waist": "71-76", "Inseam": "80" },
      "L": { "Waist": "76-81", "Inseam": "82" },
      "XL": { "Waist": "81-86", "Inseam": "84" }
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        maxWidth: 600,
        maxHeight: "80vh",
        overflow: "auto"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>Guida alle taglie</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer" }}>×</button>
        </div>
        
        {Object.entries(sizeChart).map(([category, sizes]) => (
          <div key={category} style={{ marginBottom: 24 }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 600 }}>{category}</h4>
            <div style={{ overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
                    <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600 }}>Taglia</th>
                    {Object.keys(sizes.XS).map(measurement => (
                      <th key={measurement} style={{ padding: "8px 12px", textAlign: "center", fontWeight: 600 }}>
                        {measurement} (cm)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(sizes).map(([size, measurements]) => (
                    <tr key={size} style={{ borderBottom: "1px solid #f0f0f0" }}>
                      <td style={{ padding: "8px 12px", fontWeight: 600 }}>{size}</td>
                      {Object.values(measurements).map((value, i) => (
                        <td key={i} style={{ padding: "8px 12px", textAlign: "center" }}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        
        <div style={{ marginTop: 16, padding: 12, background: "#f8f9fa", borderRadius: 4, fontSize: 14 }}>
          <strong>Nota:</strong> Le misure sono indicative. Per una vestibilità ottimale, consulta le recensioni dei clienti.
        </div>
      </div>
    </div>
  );
}
