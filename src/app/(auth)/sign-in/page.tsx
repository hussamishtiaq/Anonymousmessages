'use client'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import Link from "next/link"
import { ApiResponse } from "../../../types/APIREsponse"
import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { signInSchema } from '@/schema/signInSchema'
import axios, { AxiosError } from 'axios'
import { Form, FormControl,  FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {Loader2} from "lucide-react"
import { signIn } from 'next-auth/react'
import { error } from 'node:console'

const SignIn = () =>   {

   
    const [isSubmitting, setisSubmitting] = useState(false);
  
    const router = useRouter();
    // zod implementation
    type signInSchema = z.infer<typeof signInSchema>;

    const form = useForm<signInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
          
            identifier: '',
            password: ''
        }

    })
    

    const onSubmit = async (data: z.infer<typeof signInSchema>) => {
      setisSubmitting(true)
      const response=await signIn('credentials',{
        redirect:false,
        identifier:data.identifier,
        password:data.password

      })
      if(response?.error){
        toast("Error",{
          description:response.error,
        })
      }
      else{
        toast("Login Failed",{
          description:"Incorrect username or password"},)
      }
      setisSubmitting(false)
    }

    return (
        <div className='flex justify-center items-center  min-h-screen bg-gray-800'>
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                        Join True Feedback
                    </h1>
                    <p className="mb-4">Sign up to start your anonymous adventure</p>
                </div>
<Form{...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
  <FormField
          control={form.control}
          name="identifier"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="password" {...field} />
              </FormControl>
          
              <FormMessage />
            </FormItem>
          )}
        />
    
 
        <Button type='submit' disabled={isSubmitting}>
            {isSubmitting?(
                <>
                 <Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait
                </>
        ):('Signin')}
        </Button>
    </form>
</Form>
  <div className="text-center mt-4">
          <p>
            IF Not Sign Up already?{' '}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              Sign up
            </Link>
          </p>
        </div>
            </div>
        </div>
    )
}


export default SignIn