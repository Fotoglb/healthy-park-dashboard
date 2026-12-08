export function filterMockRows(rows, params = {}) {
  const { search, query, status, city, category, date, window, ...filters } = params
  const term = String(search ?? query ?? '').trim().toLocaleLowerCase()
  const filtered = rows.filter(row => {
    if (term && !Object.values(row).flat().join(' ').toLocaleLowerCase().includes(term)) return false
    for (const [key, value] of Object.entries({ status, city, category, date, window, ...filters })) {
      if (value != null && value !== '' && value !== 'الكل' && value !== 'كل النوافذ' && String(row[key]) !== String(value)) return false
    }
    return true
  })
  return filtered
}
