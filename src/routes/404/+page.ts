export function load() {
	// This document also hydrates at missing URLs, where its route ID is unavailable.
	return { isNotFoundDocument: true };
}
