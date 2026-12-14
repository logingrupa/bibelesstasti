export const legacyChapterPath = 'sogu/2/'
export function hasLegacyQuery(address) {
  return ['verse', 'lang', 'style'].some((parameter) => address.searchParams.has(parameter))
}
