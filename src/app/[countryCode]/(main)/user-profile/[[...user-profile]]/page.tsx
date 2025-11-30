import { UserProfile } from "@clerk/nextjs"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "User Profile",
  description: "Manage your account settings",
}

/**
 * User Profile Page
 * 
 * This page uses Clerk's <UserProfile> component which provides:
 * - Profile information management
 * - Email and password updates
 * - Connected accounts (Google, etc.)
 * - Security settings
 * - Account deletion
 * 
 * The [[...user-profile]] catch-all route allows Clerk to handle
 * all profile-related routes (e.g., /user-profile, /user-profile/security)
 */
export default function UserProfilePage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary font-headline mb-2">
            Account Settings
          </h1>
          <p className="text-secondary font-body">
            Manage your account information and preferences
          </p>
        </div>
        
        {/* Clerk User Profile Component */}
        <div className="bg-background-card border border-primary/20 rounded-lg p-6 shadow-lg">
          <UserProfile
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "bg-transparent shadow-none",
                navbar: "bg-background-light border-primary/20",
                navbarButton: "text-white hover:text-primary font-body",
                navbarButtonActive: "text-primary font-body",
                headerTitle: "text-white font-headline",
                headerSubtitle: "text-secondary font-body",
                profileSection: "border-primary/20",
                profileSectionTitle: "text-white font-headline",
                profileSectionContent: "text-secondary font-body",
                formButtonPrimary: "bg-gradient-to-r from-accent to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-semibold font-body",
                formFieldInput: "bg-background-light border-primary/30 text-white placeholder:text-secondary/50 focus:border-primary font-body",
                formFieldLabel: "text-white font-body",
                badge: "bg-primary/20 text-primary font-body",
                alertText: "text-secondary font-body",
                button: "text-white hover:text-primary font-body",
                identityPreview: "bg-background-light border-primary/20",
                identityPreviewText: "text-white font-body",
                identityPreviewEditButton: "text-accent hover:text-accent-400",
              },
            }}
            routing="path"
            path="/user-profile"
          />
        </div>
      </div>
    </div>
  )
}

