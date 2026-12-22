/**
 * Home page sections that are switched off for now. Their content stays in the dictionaries, so taking
 * an id off this list brings the section back, along with its menu link and its place in the numbering.
 */
export const hiddenSections: readonly string[] = ["skills"]

export function isSectionShown(id: string) {
    return !hiddenSections.includes(id)
}
