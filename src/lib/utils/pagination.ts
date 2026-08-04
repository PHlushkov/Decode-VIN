export type PaginationSlice<T> = {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export const getTotalPages = (totalItems: number, pageSize: number) =>
  Math.max(1, Math.ceil(totalItems / pageSize))

export const clampPage = (page: number, totalPages: number) =>
  Math.min(Math.max(page, 1), totalPages)

export const paginateItems = <T>(
  items: T[],
  page: number,
  pageSize: number,
): PaginationSlice<T> => {
  const totalItems = items.length
  const totalPages = getTotalPages(totalItems, pageSize)
  const currentPage = clampPage(page, totalPages)
  const startIndex = (currentPage - 1) * pageSize

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    page: currentPage,
    pageSize,
    totalItems,
    totalPages,
    hasPreviousPage: currentPage > 1,
    hasNextPage: currentPage < totalPages,
  }
}
