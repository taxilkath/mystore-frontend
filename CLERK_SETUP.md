# Clerk Authentication Setup Guide

This guide will help you set up Clerk authentication for your Next.js Medusa storefront.

## Prerequisites

- A Clerk account (sign up at https://clerk.com)
- Node.js and npm/yarn installed
- Your Next.js project set up

## Step 1: Create a Clerk Application

1. Go to https://dashboard.clerk.com
2. Click "Create Application"
3. Choose your application name
4. Select authentication methods:
   - Email/Password (enabled by default)
   - Google OAuth (recommended)
   - Other social providers as needed

## Step 2: Configure Environment Variables

Add the following environment variables to your `.env.local` file:

```env
# Clerk Authentication Keys
# Get these from your Clerk Dashboard > API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Optional: Customize Clerk behavior
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
NEXT_PUBLIC_CLERK_USER_PROFILE_URL=/user-profile
```

### Where to Find Your Keys:

1. Go to your Clerk Dashboard
2. Navigate to **API Keys** in the sidebar
3. Copy the **Publishable Key** (starts with `pk_test_` or `pk_live_`)
4. Copy the **Secret Key** (starts with `sk_test_` or `sk_live_`)

## Step 3: Enable Google OAuth

1. In Clerk Dashboard, go to **User & Authentication** > **Social Connections**
2. Click on **Google**
3. Toggle **Enable Google** to ON
4. You'll need to:
   - Create a Google OAuth 2.0 Client ID in Google Cloud Console
   - Add the Client ID and Client Secret to Clerk
   - Configure authorized redirect URIs

### Google OAuth Setup:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to **Credentials** > **Create Credentials** > **OAuth 2.0 Client ID**
5. Configure consent screen
6. Add authorized redirect URI from Clerk (shown in Clerk dashboard)
7. Copy Client ID and Client Secret to Clerk

## Step 4: Configure Clerk Settings

### Allowed Redirect URLs

In Clerk Dashboard > **Paths**:
- Add your development URL: `http://localhost:8000`
- Add your production URL: `https://yourdomain.com`

### Email Settings

1. Go to **Email & Phone** in Clerk Dashboard
2. Customize email templates if needed
3. Configure email provider (Clerk's default or your own)

## Step 5: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to:
   - Sign In: `http://localhost:8000/sign-in`
   - Sign Up: `http://localhost:8000/sign-up`
   - User Profile: `http://localhost:8000/user-profile` (requires sign in)

3. Test the following:
   - Email/password sign up
   - Email/password sign in
   - Google OAuth sign in
   - User profile access
   - Protected routes (should redirect to sign-in if not authenticated)

## Step 6: Production Deployment

Before deploying to production:

1. **Create a Production Application** in Clerk Dashboard
2. **Update Environment Variables** with production keys:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
   CLERK_SECRET_KEY=sk_live_...
   ```
3. **Update Allowed Redirect URLs** in Clerk Dashboard to include your production domain
4. **Test OAuth** in production environment

## File Structure

The following files have been created/modified for Clerk integration:

```
src/
├── app/
│   ├── layout.tsx                          # Added ClerkProvider
│   ├── [countryCode]/(main)/
│   │   ├── sign-in/[[...sign-in]]/page.tsx # Sign in page
│   │   ├── sign-up/[[...sign-up]]/page.tsx # Sign up page
│   │   └── user-profile/[[...user-profile]]/page.tsx # User profile page
│   └── api/
│       └── protected/route.ts              # Example protected API route
├── lib/
│   └── hooks/
│       └── use-auth.ts                     # Custom auth hooks
├── modules/
│   └── layout/
│       └── templates/
│           └── nav/
│               └── index.tsx               # Added UserButton
└── middleware.ts                           # Added Clerk protection
```

## Usage Examples

### Check Authentication Status

```tsx
import { useAuth } from "@lib/hooks/use-auth"

function MyComponent() {
  const { isSignedIn, isLoaded } = useAuth()
  
  if (!isLoaded) return <div>Loading...</div>
  
  if (isSignedIn) {
    return <div>User is signed in</div>
  }
  
  return <div>User is not signed in</div>
}
```

### Get User Information

```tsx
import { useUser } from "@lib/hooks/use-auth"

function MyComponent() {
  const { user, email, firstName, lastName } = useUser()
  
  if (!user) return <div>Not signed in</div>
  
  return (
    <div>
      <p>Email: {email}</p>
      <p>Name: {firstName} {lastName}</p>
    </div>
  )
}
```

### Protect Server Components

```tsx
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

export default async function ProtectedPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect("/sign-in")
  }
  
  return <div>Protected content</div>
}
```

### Protect API Routes

```tsx
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export async function GET() {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  
  return NextResponse.json({ userId })
}
```

## Protected Routes

The following routes are protected by default (require authentication):
- `/cart`
- `/checkout`
- `/account`
- `/user-profile`

To add more protected routes, edit `src/middleware.ts`:

```ts
const isProtectedRoute = createRouteMatcher([
  '/cart(.*)',
  '/checkout(.*)',
  '/account(.*)',
  '/user-profile(.*)',
  '/your-new-route(.*)', // Add your route here
])
```

## Customization

### Styling Clerk Components

Clerk components can be customized using the `appearance` prop. See the sign-in, sign-up, and user-profile pages for examples.

### Redirect After Sign In/Out

Configure redirects in:
- `src/app/[countryCode]/(main)/sign-in/[[...sign-in]]/page.tsx`
- `src/app/[countryCode]/(main)/sign-up/[[...sign-up]]/page.tsx`
- `src/modules/layout/templates/nav/index.tsx` (UserButton)

## Troubleshooting

### "Clerk: Missing publishableKey" Error

- Ensure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is set in `.env.local`
- Restart your development server after adding environment variables

### OAuth Not Working

- Verify OAuth is enabled in Clerk Dashboard
- Check that redirect URIs are correctly configured
- Ensure Client ID and Secret are correct in Clerk Dashboard

### Protected Routes Not Working

- Check that `middleware.ts` is in the `src/` directory
- Verify the route matcher includes your routes
- Ensure Clerk middleware is properly configured

## Additional Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Clerk Next.js Integration](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk Components](https://clerk.com/docs/components/overview)

## Support

For issues specific to this integration, check the code comments in:
- `src/middleware.ts`
- `src/app/[countryCode]/(main)/sign-in/[[...sign-in]]/page.tsx`
- `src/lib/hooks/use-auth.ts`

For Clerk-specific issues, visit [Clerk Support](https://clerk.com/support).

