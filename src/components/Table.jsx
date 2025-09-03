import React from 'react';

export default function Table({ columns, rows }) {
  return (
    <table className="table w-full">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.name || col}>{col.label || col.name || col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={row.id || rowIndex}>
            {columns.map((col, colIndex) => (
              <td key={col.name || colIndex}>
                {col.renderer ? col.renderer(row) : row[col.name || col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}