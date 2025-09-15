import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Join Iminds</h1>
          <p className="text-muted-foreground">
            Create your account to get started
          </p>
        </div>
        <SignUp
          appearance={{
            elements: {
              formButtonPrimary: "bg-primary hover:bg-primary/90",
              card: "bg-card border border-border shadow-lg",
              headerTitle: "text-foreground",
              headerSubtitle: "text-muted-foreground",
              socialButtonsBlockButton: "border border-input hover:bg-accent",
              socialButtonsBlockButtonText: "text-foreground",
              formFieldInput: "bg-background border border-input",
              footerActionLink: "text-primary hover:text-primary/80",
              identityPreviewText: "text-foreground",
              formFieldLabel: "text-foreground",
              formFieldSuccessText: "text-green-600",
              formFieldErrorText: "text-red-600",
            },
          }}
          path="/sign-up"
          routing="path"
          signInUrl="/sign-in"
          afterSignUpUrl="/dashboard"
          initialValues={{
            emailAddress: "",
            phoneNumber: "",
          }}
        />
      </div>
    </div>
  );
}
