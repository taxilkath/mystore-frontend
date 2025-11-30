import { Button, Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="bg-background-light border border-primary/20 rounded-lg p-6 flex items-center justify-between">
      <div className="flex-1">
        <Heading level="h2" className="txt-xlarge text-primary font-headline mb-2">
          Already have an account?
        </Heading>
        <Text className="txt-medium text-secondary">
          Sign in for a better experience.
        </Text>
      </div>
      <div className="ml-6">
        <LocalizedClientLink href="/account">
          <Button variant="secondary" className="h-12 px-6 vape-btn-secondary" data-testid="sign-in-button">
            Sign in
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default SignInPrompt
