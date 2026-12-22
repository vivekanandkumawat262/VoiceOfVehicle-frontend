
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

interface DataTableProps {
  title: string;
  columns: string[];
  rows: (string | number)[][];
}

function DataTable({ title, columns, rows }: DataTableProps) {
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    return rows.filter(row =>
      row.some(value =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [rows, search]);

  return (
    <div className="table-card">
      <div className="table-header">
        <h2>{title}</h2>

        <div className="table-search">
          <Search size={17} />
          <input
            placeholder="Search records..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              {columns.map(column => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredRows.length > 0 ? (
              filteredRows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="empty-cell">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {filteredRows.length} of {rows.length} records
      </div>
    </div>
  );
}

export default DataTable;
