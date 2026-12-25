function signature(row) {
  return JSON.stringify(row.map((value) => typeof value === 'number' && !Number.isInteger(value)
    ? Number(value.toFixed(4)) : value));
}

function unmatched(rows, signatures) {
  const available = new Map();
  for (const key of signatures) available.set(key, (available.get(key) ?? 0) + 1);
  return rows.filter((row) => {
    const key = signature(row);
    const count = available.get(key) ?? 0;
    if (count === 0) return true;
    available.set(key, count - 1);
    return false;
  });
}

export function compareResultSets(actual, expected, sortKeys) {
  const missingRows = unmatched(expected.rows, actual.rows.map(signature));
  const extraRows = unmatched(actual.rows, expected.rows.map(signature));
  const sameRows = actual.columns.length === expected.columns.length && !missingRows.length && !extraRows.length;
  // SQL does not guarantee a relative order for rows whose sort keys tie.
  const key = (row) => signature(sortKeys.map((index) => row[index]));
  const orderMismatch = Boolean(sameRows && sortKeys.length &&
    actual.rows.some((row, index) => key(row) !== key(expected.rows[index])));
  return { match: sameRows && !orderMismatch, missingRows, extraRows, orderMismatch };
}

export function displayColumns(metadata) {
  const used = new Set();
  return metadata.map((column, i) => {
    const name = column.name || `Colonne ${i + 1}`;
    let label = name;
    let suffix = 2;
    while (used.has(label)) label = `${name} (${suffix++})`;
    used.add(label);
    return label;
  });
}

export function displayRows(columns, rows, limit = 500) {
  return rows.slice(0, limit).map((cells) =>
    Object.fromEntries(columns.map((name, index) => [name, cells[index]])));
}
