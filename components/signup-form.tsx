"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { SubmitEvent, useState } from "react"
import { toast } from "sonner"

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
    /*preparing state for each input*/
    const[name, setName] = useState<string>("")
    const[email, setEmail] = useState<string>("")
    const[password, setPassword] = useState<string>("")
    const[role, setRole] = useState<string>("")

    async function handleRegister(event: SubmitEvent<HTMLFormElement>){
     try {
      event.preventDefault()
      //*prepare request*//
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/register`
      const payload = new FormData()
      payload.append("name", name)
      payload.append("email", email)
      payload.append("password", password)
      payload.append("role", role)

      //*sending to backend*//
      const response = await fetch (url, {
        method: "POST",
        body: payload
      })

      //*handle response*//
      const responseData = await response.json()
      const message: string = 
      typeof responseData?.message == `string` ? 
      responseData?.message : 
      Object.values(responseData?.message).join(",")

      const status : boolean = responseData?.status || false

      if(!response.ok || !status){
        toast.error(message || "Register failed", {className: "bg-rose-500 text-white"})
        return;
      }

      toast.success(message || "Register success", {className: "bg-green-500 text-white"})
      //*redirect*//

     } catch (error) {
      console.log(error);
      toast.error("Register failed", {className: "bg-rose-500 text-white"})
     }

    }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input value={name} onChange={e => setName(e.target.value)} id="name" type="text" placeholder="John Doe" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  value={email} onChange={e => setEmail(e.target.value)}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input value={password} onChange={e => setPassword(e.target.value)} id="password" type="password" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="role">
                      Pilih Role
                    </FieldLabel>
                    <Select value={role} onValueChange={value => setRole(value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih Role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                    </Select>
                  </Field>
                </Field>
                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>
              <Field>
                <Button type="submit">Create Account</Button>
                <FieldDescription className="text-center">
                  Already have an account? <a href="#">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
