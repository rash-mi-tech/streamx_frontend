type Detail = string | number | string[] | null | undefined

export function formatDetail(value: Detail): string {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "Not available"
  return value === null || value === undefined || value === "" ? "Not available" : String(value)
}

export function formatRating(value: number | string | null | undefined): string {
  return value === null || value === undefined || value === "" ? "Not available" : `${value}/10`
}
