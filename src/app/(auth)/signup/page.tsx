"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema, signUpType } from "@/schemas/signUp";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signUp } from "./signup.action";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const router = useRouter()


  
  const form = useForm<signUpType>({
    mode: "onTouched",
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });




  async function onSubmit(data: signUpType) {
    const resMessage = await signUp(data)

    if (resMessage=== "success"){
      toast.success("Sign Up Successfully", {
        position:"top-center"
      })
    }else{
      toast.error(resMessage , {
        position:"top-center"
      })
    }

    router.push("/login")

  }
  






  return (
<div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-secondary/40 px-4 py-12">
  <div className="w-full max-w-md">

    {/* Logo */}
    <div className="mb-10 text-center">
      <Link href="/" className="font-serif text-4xl font-bold tracking-tight">
        Buytique
      </Link>
      <p className="mt-2 text-sm text-muted-foreground">
        Create your account and start shopping ✨
      </p>
    </div>

    {/* Card */}
    <div className="rounded-3xl border border-border/60 bg-background/80 backdrop-blur-xl p-8 shadow-xl">

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >

        {/* Name */}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Full Name</FieldLabel>
              <Input
                {...field}
                placeholder="Enter your name"
                className="h-11 rounded-xl focus:ring-2 focus:ring-foreground/20"
              />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <Input
                {...field}
                type="email"
                placeholder="example@gmail.com"
                className="h-11 rounded-xl focus:ring-2 focus:ring-foreground/20"
              />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Phone */}
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Phone</FieldLabel>
              <Input
                {...field}
                placeholder="010xxxxxxxx"
                className="h-11 rounded-xl focus:ring-2 focus:ring-foreground/20"
              />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Password</FieldLabel>

              <div className="relative">
                <Input
                  {...field}
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  className="h-11 rounded-xl pr-10 focus:ring-2 focus:ring-foreground/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Confirm Password */}
        <Controller
          name="rePassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Confirm Password</FieldLabel>

              <div className="relative">
                <Input
                  {...field}
                  type={showRePassword ? "text" : "password"}
                  placeholder="********"
                  className="h-11 rounded-xl pr-10 focus:ring-2 focus:ring-foreground/20"
                />
                <button
                  type="button"
                  onClick={() => setShowRePassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                >
                  {showRePassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Submit */}
        <Button
          type="submit"
          className="w-full cursor-pointer h-11 rounded-xl font-medium text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            "Create Account"
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">OR</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline underline-offset-4 hover:opacity-80 transition"
        >
          Sign in
        </Link>
      </p>
    </div>
  </div>
</div>
  );
}