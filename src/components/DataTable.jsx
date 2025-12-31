import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table"

export default function DataTable({ data, onEdit }) {
  const columns = [
    { accessorKey: "entity", header: "Entity" },
    {
      accessorKey: "gender",
      header: "Gender",
      cell: ({ getValue }) => (
        <span className={`badge ${getValue().toLowerCase()}`}>
          {getValue()}
        </span>
      ),
    },
    { accessorKey: "requestDate", header: "Request date" },
    { accessorKey: "country", header: "Country" },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <button className="edit-btn" onClick={() => onEdit(row.original)}>
          ✏️
        </button>
      ),
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((header) => (
              <th key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id}>
                {flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext()
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
