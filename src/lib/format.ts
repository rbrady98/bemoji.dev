/** Formats an ISO date (YYYY-MM-DD) like "30 December 2024". */
export function formatDate(iso: string): string {
	return new Intl.DateTimeFormat('en-IE', { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(iso)
	);
}
