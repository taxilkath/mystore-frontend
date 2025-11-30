import { SignIn } from "@clerk/nextjs"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account",
}

/**
 * Sign In Page (Fallback/Full Page)
 * 
 * This page serves as a fallback for direct navigation to /sign-in
 * The primary authentication method is now via Clerk's modal dialogs
 * triggered by <SignInButton> components in the navbar.
 * 
 * This page uses Clerk's <SignIn> component which provides:
 * - Email/password authentication
 * - Google OAuth (if enabled in Clerk dashboard)
 * - Social login options
 * - Password reset functionality
 * 
 * The [[...sign-in]] catch-all route allows Clerk to handle
 * all sign-in related routes (e.g., /sign-in, /sign-in/factor-one)
 */
export default function SignInPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary font-headline mb-2">
            Welcome Back
          </h1>
          <p className="text-secondary font-body">
            Sign in to your account to continue
          </p>
        </div>
        
        {/* Clerk Sign In Component */}
        <div className="bg-background-card border border-primary/20 rounded-lg p-6 shadow-lg">
          <SignIn
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "bg-transparent shadow-none",
                headerTitle: "text-white font-headline",
                headerSubtitle: "text-secondary font-body",
                socialButtonsBlockButton: "bg-background-light border-primary/30 text-white hover:bg-background hover:border-primary transition-colors font-body",
                formButtonPrimary: "bg-gradient-to-r from-accent to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-semibold font-body",
                formFieldInput: "bg-background-light border-primary/30 text-white placeholder:text-secondary/50 focus:border-primary font-body",
                formFieldLabel: "text-white font-body",
                footerActionLink: "text-accent hover:text-accent-400 font-body",
                identityPreviewText: "text-white font-body",
                identityPreviewEditButton: "text-accent hover:text-accent-400",
                formResendCodeLink: "text-accent hover:text-accent-400 font-body",
                alertText: "text-secondary font-body",
              },
            }}
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            afterSignInUrl="/"
            afterSignOutUrl="/"
          />
        </div>
      </div>
    </div>
  )
}

