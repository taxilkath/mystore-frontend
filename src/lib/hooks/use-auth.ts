"use client"

import { useUser as useClerkUser, useAuth as useClerkAuth } from "@clerk/nextjs"

/**
 * Custom hook to check if user is authenticated
 * 
 * @returns {boolean} true if user is authenticated, false otherwise
 * 
 * Usage:
 * ```tsx
 * const { isSignedIn } = useAuth()
 * if (isSignedIn) {
 *   // User is logged in
 * }
 * ```
 */
export function useAuth() {
  const { isSignedIn, isLoaded } = useClerkAuth()

  return {
    isSignedIn: isSignedIn ?? false,
    isLoaded,
  }
}

/**
 * Custom hook to get current user information
 * 
 * @returns {object} User object with id, email, firstName, lastName, etc.
 * 
 * Usage:
 * ```tsx
 * const { user } = useUser()
 * if (user) {
 *   console.log(user.emailAddresses[0].emailAddress)
 * }
 * ```
 */
export function useUser() {
  const { user, isLoaded } = useClerkUser()

  return {
    user,
    isLoaded,
    // Helper properties for easier access
    userId: user?.id,
    email: user?.emailAddresses?.[0]?.emailAddress,
    firstName: user?.firstName,
    lastName: user?.lastName,
    fullName: user?.fullName,
    imageUrl: user?.imageUrl,
  }
}

