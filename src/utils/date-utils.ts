export function formatDateToYYYYMMDD(date: Date): string {
	return date.toISOString().substring(0, 10);
}

// Frontmatter dates are calendar days. Only an explicit later revision counts.
export function revisionDate(
	published: Date,
	updated?: Date,
): string | undefined {
	if (!updated) return;
	const day = formatDateToYYYYMMDD(updated);
	return day > formatDateToYYYYMMDD(published) ? day : undefined;
}
