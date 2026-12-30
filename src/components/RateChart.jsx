/** A real table whose value cells carry a bar, so the chart and its data are one thing. */
export function RateChart({ caption, groups }) {
  const max = Math.max(...groups.flatMap(({ rows }) => rows.map(([, value]) => value)));
  return (
    <table className="chart">
      <caption>{caption}</caption>
      <colgroup><col className="name-column" /><col /></colgroup>
      <thead className="visually-hidden">
        <tr><th scope="col">Builder</th><th scope="col">Median violations per 100 elements</th></tr>
      </thead>
      {groups.map(({ group, accent, rows }) => (
        <tbody key={group} className={accent ? 'accent' : undefined}>
          {rows.length > 1 && <tr><th className="group" scope="rowgroup" colSpan="2">{group}</th></tr>}
          {rows.map(([name, value]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>
                <span className="track">
                  <span className="bar" style={{ width: `${(value / max) * 100}%` }} />
                  <span className="value">{value.toFixed(2)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
