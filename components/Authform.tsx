"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  Controller,
  useForm,
  type Control,
  type ControllerRenderProps,
} from "react-hook-form"
import * as z from "zod"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"


import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type FormType = "sign-in" | "sign-up"

// One schema shape for both modes, so the form's value type never changes.
// The name rule is applied conditionally instead of by swapping schemas —
// swapping them gives useForm two different Resolver types and won't compile.
const authSchema = (isSignUp: boolean) =>
  z
    .object({
      name: z.string().optional(),
      email: z.email("Enter a valid email address."),
      password: z.string().min(8, "Password must be at least 8 characters."),
    })
    .refine((v) => !isSignUp || (v.name?.trim().length ?? 0) >= 2, {
      path: ["name"],
      message: "Name must be at least 2 characters.",
    })

type AuthValues = z.infer<ReturnType<typeof authSchema>>
type AuthFieldName = keyof AuthValues & string

function AuthField({
  control,
  name,
  label,
  description,
  render,
}: {
  control: Control<AuthValues>
  name: AuthFieldName
  label: string
  description?: string
  render: (props: {
    field: ControllerRenderProps<AuthValues, AuthFieldName>
    invalid: boolean
  }) => React.ReactElement
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          {render({ field, invalid: fieldState.invalid })}
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  )
}

const AuthForm = ({ type }: { type: FormType }) => {
  const isSignUp = type === "sign-up"

  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const form = useForm<AuthValues>({
    resolver: zodResolver(authSchema(isSignUp)),
    defaultValues: { name: "", email: "", password: "" },
  })

  async function onSubmit(values: AuthValues) {
    setIsLoading(true)
    try {
      console.log(values) // later: await fetch("/api/auth/login", ...)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <Image
            src="/assets/icons/logo-full-brand.svg"
            alt="Logo"
            width={224}
            height={82}
            className="h-auto w-[220px]"
            priority
          />
        </div>
      </div>
      <h1 className="form-title">
        {type === "sign-in" ? "Sign In" : "Sign Up"}
      </h1>
      <FieldGroup>
        {isSignUp && (
          <AuthField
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

        <AuthField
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

        <AuthField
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

        <AuthField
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

        <Button type="submit" className="form-submit-button" disabled={isLoading}>
          {type === "sign-in" ? "Sign In" : "Sign Up"}
          {isLoading && (
            <Image
              src="/assets/icons/loader.svg"
              alt="loader"
              width={24}
              height={24}
              className="animate-spin ml-2"
            />
          )}
        </Button>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <div className="flex justify-center items-center text-sm text-light-100">
          <p className="text-light-100">
            {type === "sign-in"
              ? "Don't have an account?"
              : "Already have an account?"}
          </p>
          <Link
            href={type === "sign-in" ? "/sign-up" : "/sign-in"}
            className="ml-1 font-medium text-brand hover:underline"
          >
            {type === "sign-in" ? "Sign Up" : "Sign In"}
          </Link>
        </div>
      </FieldGroup>
    </form>
  )
}

export default AuthForm