import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="w-full max-w-md bg-background-card border border-primary/20 rounded-xl p-8 shadow-2xl"
      data-testid="login-page"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-headline font-bold text-primary mb-2">Welcome Back</h1>
        <p className="text-secondary font-body">
          Sign in to access your premium vape collection
        </p>
      </div>

      {/* Email/Password Form */}
      <form className="space-y-4" action={formAction}>
        <Input
          label="Email"
          name="email"
          type="email"
          title="Enter a valid email address."
          autoComplete="email"
          required
          data-testid="email-input"
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          data-testid="password-input"
        />
        
        <ErrorMessage error={message} data-testid="login-error-message" />
        
        <SubmitButton data-testid="sign-in-button" className="vape-btn-primary w-full">
          Sign In
        </SubmitButton>
      </form>

      {/* Footer */}
      <div className="text-center mt-8 pt-6 border-t border-primary/10">
        <p className="text-secondary text-sm">
          Don't have an account?{" "}
          <button
            onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
            className="text-primary hover:text-accent font-semibold transition-colors"
            data-testid="register-button"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
