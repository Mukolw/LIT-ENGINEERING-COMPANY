const BASE = import.meta.env.BASE_URL || "/";

/**
 * Returns the correct public asset URL.
 * Works in local development and GitHub Pages.
 *
 * Example:
 * asset("images/construction/construction4.jpg")
 */
export function asset(path: string): string {
	return `${BASE.replace(/\/?$/, "/")}${path.replace(/^\/+/, "")}`;
}

/**
 * Helper specifically for local images.
 */
export function localImage(path: string): string {
	return asset(path);
}

/**
 * Helper specifically for local videos.
 */
export function localVideo(path: string): string {
	return asset(path);
}
