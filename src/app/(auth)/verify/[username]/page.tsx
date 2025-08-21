'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Form } from '@/components/ui/form'
import { toast } from 'sonner'
import { verifySchema } from '@/schema/verifySchema'
import {z} from 'zod'
import axios, { AxiosError } from 'axios'
import { ApiResponse } from '@/types/APIREsponse'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
const VerifyAccount = () => {
    const router =useRouter()
    const params =useParams<{username:string}>()
     // zod implementation
  type VerifyForm = z.infer<typeof verifySchema>;

const form = useForm<VerifyForm>({
  resolver: zodResolver(verifySchema),
  defaultValues:{
    code:"",
  }
})
const onSubmit=async(data: VerifyForm)=>{
    try {
        const response=await axios.post(`/api/verify-code`,{username:params.username,
            code:data.code,
        },

        )
        toast("Success",{
            description:response.data.message
        })
        router.replace('/sign-in')
    } catch (error) {
              console.log("Error:",error)
                console.error("Error in signup of user", error)
                const axiosError = error as AxiosError<ApiResponse>
                let errorMessage = axiosError.response?.data?.message
                toast("Signup Failed",
                    {
                        description: errorMessage,
    
                    },
    
                )
            } 
}
  return (
    <>

       <div className='flex justify-center items-center  min-h-screen bg-gray-800'>
          <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                        Verify Your Account
                    </h1>
                    <p className="mb-4">Enter the verification Email sent to yout email</p>
                </div>
             
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Verification Code</FormLabel>
              <FormControl>
                <Input placeholder="code" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  
          </div>
       </div>
    </>
  )
}

export default VerifyAccount