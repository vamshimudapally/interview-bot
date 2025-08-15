"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "./ui/button"
import {
  Form
} from "./ui/form"
import { Input } from "./ui/input"
import Link from "next/link"
import { toast } from "sonner"
import FormField from "./FormField"
import { useRouter } from "next/navigation"




const authFormSchema = (type:FormType) => {
  return z.object({
    name:type === 'sign-up' ? z.string().min(3) : z.string().optional(),
    email: z.string().email(),
    password: z.string().min(3),
  })
}
const AuthForm = ({type} : {type : FormType})  => {
  const router = useRouter();
    const formSchema = authFormSchema(type)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })
 
  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    try{
      if(type === 'sign-up'){
        toast.success('Account created succesfully. Please sign in');
        router.push('/sign-in')
      }else{
        toast.success('Signed in succesfully');
        router.push('/')
      }
    }catch(error){
      console.log(error);
      toast.error(`There was an error: ${error}`)
    }
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }

  const isSignIn = type === 'sign-in';
  return (
    <div className="card-border lg:min-w-[566px]">
      <div className="flex flex-col gap-6 card py-14 px-10">
        <div className="flex flex-row gap-2 justify-center">
          <img src ="logo.svg"  alt="logo" height={32} />
          <h2 className="text-primary-100">zoRobot</h2>
        </div>
        <h3>Practice job interview with AI</h3>
      
         <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full mt-4 form">
        
      {!isSignIn && (
          <FormField 
            control={form.control} 
            name="name" 
            label="Name" 
            placeholder="Your Name"  />
      )}
      <FormField 
        control={form.control} 
        name="email" 
        label="Email" 
        placeholder="Your Email address" 
        type="email"
      />


      <FormField 
        control={form.control} 
        name="password" 
        label="Password" 
        placeholder="Enter Password" 
        type="password" 
      />

        <Button  type="submit" className="btn">{isSignIn ? 'Sign in' : "Create An account"} </Button>
      </form>
    </Form> 
    <p className="text-center">
      {isSignIn ? 'No Account Yet?' : 'Already Have an Account?' } 
      <Link href={!isSignIn ? '/sign-in' : '/sign-up' } className="font-bold text-user-primary ml-1">
      {!isSignIn ? 'Sign in' : 'Sign Up'}
      </Link>
    </p>
    </div>
    </div>
  )
}

export default AuthForm