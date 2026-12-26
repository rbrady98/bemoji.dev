/** Formats an ISO date (YYYY-MM-DD) like "30 December 2024". */
export function formatDate(iso: string): string {
	return new Intl.DateTimeFormat('en-IE', { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(iso)
	);
}

// taken from flavio copes https://flaviocopes.com/how-to-slugify-a-string-in-javascript/
export function slugify(str: string): string {
	// Remove leading and trailing whitespace
	str = str.trim();
	// Make the string lowercase
	str = str.toLowerCase();
	// Remove accents, swap ñ for n, etc
	str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	// Remove invalid characters
	str = str.replace(/[^a-z0-9 -]/g, '');
	// Replace whitespace with a hyphen
	str = str.replace(/\s+/g, '-');
	// Collapse consecutive hyphens
	str = str.replace(/-+/g, '-');
	// Remove leading and trailing hyphens
	str = str.replace(/^-+|-+$/g, '');

	return str;
}
