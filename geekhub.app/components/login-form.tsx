"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

const loginSchema = z.object({
  email: z.string().min(1, "Usuário obrigatório"),
  password: z.string().min(8, "Mínima 8 caracteres"),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginForm) => {
    console.log(data)
  }

  return (
    <div className={cn("flex flex-col gap-6 radius-sm", className)} {...props}>
      <form
        className="p-6 md:p-8"
        onSubmit={(e) => {
          console.log("form submetido")
          handleSubmit(onSubmit)(e)
        }}
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold">Bem-vindo de volta</h1>
            <p className="text-balance text-muted-foreground">
              Faça login na sua conta do Geekhub
            </p>
          </div>

          <Field>
            <FieldLabel htmlFor="username">Usuário</FieldLabel>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
              <Input
                {...register("email")}
                id="username"
                className="pl-7"
                placeholder="username"
              />
            </div>
            {errors.email && (
              <span className="text-sm text-destructive">
                {errors.email.message}
              </span>
            )}
          </Field>

          <Field>
            <div className="flex items-center">
              <FieldLabel htmlFor="password">Senha</FieldLabel>
              <a href="#" className="ml-auto text-sm underline-offset-2 hover:underline">
                Esqueceu a senha?
              </a>
            </div>
            <Input
              {...register("password")}
              id="password"
              type="password"
              placeholder="•••••••••••"
            />
            {errors.password && (
              <span className="text-sm text-destructive">
                {errors.password.message}
              </span>
            )}
          </Field>

          <Field>
            <Button type="submit">Login</Button>
          </Field>

          <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
            Ou continue com
          </FieldSeparator>

          <Field>
            <Button variant="outline" type="button">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="white"
                />
              </svg>
              <span className="sr-only">Login with Google</span>
            </Button>
          </Field>

          <FieldDescription className="text-center">
            Não possui uma conta? <a href="/signup">Criar</a>
          </FieldDescription>
        </FieldGroup>
      </form>
    </div>
  )
}