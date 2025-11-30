/**
 * Utility functions for handling image URLs
 */

/**
 * Sanitizes an image URL by removing trailing whitespace and control characters
 * @param url - The image URL to sanitize
 * @returns The sanitized URL
 */
export function sanitizeImageUrl(url: string): string {
  if (!url) return url
  
  // Remove trailing whitespace and control characters
  return url.trimEnd()
}

/**
 * Validates an image URL and returns a safe version
 * @param url - The image URL to validate
 * @returns The validated URL or null if invalid
 */
export function validateImageUrl(url: string): string | null {
  if (!url) return null
  
  const sanitizedUrl = sanitizeImageUrl(url)
  
  try {
    // Basic URL validation
    new URL(sanitizedUrl)
    return sanitizedUrl
  } catch {
    return null
  }
}

/**
 * Creates a safe image src attribute value
 * @param url - The image URL
 * @returns The safe URL or an empty string
 */
export function getSafeImageSrc(url: string): string {
  const safeUrl = validateImageUrl(url)
  return safeUrl || ""
}
