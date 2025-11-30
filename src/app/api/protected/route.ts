import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

/**
 * Protected API Route Example
 * 
 * This route demonstrates how to use Clerk's auth() function
 * to protect API routes and access user information.
 * 
 * Usage:
 * - GET /api/protected - Returns user information if authenticated
 * - Returns 401 if user is not authenticated
 * 
 * To use this pattern in other API routes:
 * ```ts
 * import { auth } from "@clerk/nextjs/server"
 * 
 * export async function GET() {
 *   const { userId } = await auth()
 *   
 *   if (!userId) {
 *     return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
 *   }
 *   
 *   // Your protected logic here
 *   return NextResponse.json({ userId, message: "Success" })
 * }
 * ```
 */
export async function GET() {
  try {
    // Get the current user's authentication state
    const { userId, sessionId } = await auth()

    // If user is not authenticated, return 401
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in to access this resource" },
        { status: 401 }
      )
    }

    // User is authenticated, return user information
    return NextResponse.json({
      message: "Successfully accessed protected route",
      userId,
      sessionId,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error in protected route:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * Example POST handler for protected route
 */
export async function POST(request: Request) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()

    // Your protected POST logic here
    return NextResponse.json({
      message: "POST request successful",
      userId,
      data: body,
    })
  } catch (error) {
    console.error("Error in protected POST route:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

