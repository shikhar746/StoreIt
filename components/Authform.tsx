"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"

type FormType = "sign-in" | "sign-up"

const signInSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
})

const signUpSchema = signInSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters."),
})

type AuthValues = z.infer<typeof signUpSchema>

const AuthForm = ({ type }: { type: FormType }) => {
  const isSignUp = type === "sign-up"

  const form = useForm<AuthValues>({
    resolver: zodResolver(isSignUp ? signUpSchema : signInSchema),
    defaultValues: { name: "", email: "", password: "" },
  })

  async function onSubmit(values: AuthValues) {
    console.log(values) // wire to /api/auth/{register,login} once the backend exists
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-sm">
      <FieldGroup>
        {isSignUp && (
          <FormField
            control={form.control}
            name="name"
            label="Full name"
            render={({ field, invalid }) => (
              <Input
                {...field}
                id="name"
                placeholder="Enter your full name"
                aria-invalid={invalid}
              />
            )}
          />
        )}

        <FormField
          control={form.control}
          name="email"
          label="Email"
          render={({ field, invalid }) => (
            <Input
              {...field}
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={invalid}
            />
          )}
        />

        <FormField
          control={form.control}
          name="password"
          label="Password"
          description={isSignUp ? "At least 8 characters." : undefined}
          render={({ field, invalid }) => (
            <Input
              {...field}
              id="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              aria-invalid={invalid}
            />
          )}
        />

        {/* OTP — deferred. Needs a backend first:
            an email provider, an otp_codes table (code hash, expiry,
            attempt count), and rate limiting on verify.
            Swap the password field above for this once that exists.

        <FormField
          control={form.control}
          name="otp"
          label="One-time code"
          description="We sent a 6-digit code to your email."
          render={({ field, invalid }) => (
            <Input
              {...field}
              id="otp"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              aria-invalid={invalid}
            />
          )}
        />
        */}

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting
            ? "Please wait…"
            : isSignUp
              ? "Create account"
              : "Sign in"}
        </Button>
      </FieldGroup>
    </form>
  )
}

export default AuthForm