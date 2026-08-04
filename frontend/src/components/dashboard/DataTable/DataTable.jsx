function DataTable({
  title,
  columns,
  data,
}) {
  return (
    <div
      className="
        mt-8
        bg-surface
        border
        border-border-custom
        rounded-2xl
        shadow-sm
        overflow-hidden
        text-left
      "
    >
      <div className="p-6 border-b border-border-custom">
        <h2 className="text-lg font-bold text-text-primary">
          {title}
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px]">

          <thead className="bg-slate-50 text-text-secondary text-xs uppercase tracking-wider font-semibold border-b border-border-custom">
            <tr>

              {columns.map((column) => (
                <th
                  key={column}
                  className="
                    text-left
                    px-6
                    py-4
                    font-bold
                  "
                >
                  {column}
                </th>
              ))}

            </tr>
          </thead>

          <tbody className="divide-y divide-border-custom text-sm text-text-primary">

            {data.map((row, index) => (

              <tr
                key={index}
                className="hover:bg-slate-50/50 transition-colors"
              >

                {row.map((cell, i) => (

                  <td
                    key={i}
                    className="px-6 py-4"
                  >
                    {cell === "Active" ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                        Active
                      </span>
                    ) : cell === "Pending" ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/50">
                        Pending
                      </span>
                    ) : (
                      cell
                    )}
                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default DataTable;