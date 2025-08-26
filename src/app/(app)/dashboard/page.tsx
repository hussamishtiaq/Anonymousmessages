'use client'
import { useParams } from 'next/navigation'
import React, { useCallback, useEffect, useState } from 'react'
import { Separator } from "@/components/ui/separator"
import { Message } from '@/models/Messages.model'
import {toast} from 'sonner'
import { Switch } from '@radix-ui/react-switch'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { acceptMessagesSchema } from '@/schema/acceptMessageSchema'
import axios, { AxiosError } from 'axios'
import { ApiResponse } from '@/types/APIREsponse'
import { tryLoadManifestWithRetries } from 'next/dist/server/load-components'
import MessageCard from '@/components/build-component/MessageCard'
import { Loader2, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { User } from 'next-auth'
const Dashboard = () => {
const [messages,setMessages]=useState<Message[]>([])
const [isloading,setIsLoading]=useState(false)
const [iswitchLoading, setIsSwitchLoading] = useState(false);
const [baseUrl,setBaseUrl]=useState("")
const handleDeleteMessage=(messageId:string)=>{
  setMessages(messages.filter((message)=>message._id!==messageId))
}
  const {data:session}=useSession()
  const  form=useForm({
    resolver:zodResolver(acceptMessagesSchema)
  })
const {register,watch,setValue}=form;
const acceptMesages=watch('acceptMessages') 
  const fetchAcceptMessage=useCallback(async()=>{
    setIsSwitchLoading(true)
    try {
      const response =await axios.get<ApiResponse>('/api/accept-messages')
      setValue('acceptMessages',response.data.isAcceptingMessages??false)

    } catch (error) {
      const axiosError =error as AxiosError<ApiResponse>
      toast.error("Error",{
        description:axiosError.response?.data.message||"Failed to fetch message setting",
        
      })
    }finally{
      setIsSwitchLoading(false)
    }

  },[setValue])
  const fetchMessage=useCallback(async(refresh:boolean=false)=>{
setIsLoading(true)
setIsSwitchLoading(false)
try {
  const response =await axios.get<ApiResponse>('/api/get-messages')
  setMessages(response.data.messages||[])
  if(refresh){
    toast.error("Refresh",{
      description:"Showing latest mesages"
    })
  }
} catch (error) {
   const axiosError =error as AxiosError<ApiResponse>
  toast.error("Error",{
        description:axiosError.response?.data.message||"Failed to fetch message setting",
        
      })
}
finally{
setIsLoading(false)
setIsSwitchLoading(false)
}
  },[setIsLoading,setMessages])
  useEffect(()=>{
if(!session||!session.user) return
fetchMessage()
fetchAcceptMessage()
  },[session,setValue,fetchAcceptMessage,fetchMessage])
  //handle switch change
  const handleSwitchChange=async(checked:boolean)=>{
    try{
const response =await axios.post<ApiResponse>('/api/accept-messages',{acceptMesages:acceptMesages}) 
setValue('acceptMessages',checked)
toast(response.data.message)
    }catch(error){
  const axiosError =error as AxiosError<ApiResponse>
  toast.error("Error",{
        description:axiosError.response?.data.message||"Failed to fetch message setting",
        
      })
    }
  }
  const username=session?.user?.username  
  //TODO:do more research
  useEffect(()=>{
    if(typeof window!== "undefined"){
      setBaseUrl(`${window.location.protocol}//${window.location.host}`)
    }
    
  },[])
  const profileUrl=`${baseUrl}/u/${username}`
  const copyToClipboard=()=>{
    navigator.clipboard.writeText(profileUrl)
    toast.success("URL copied",
      {description:"Profile URL has been copied to clipboard"}
    )
  }
  if(!session||!session.user){
return <div>Please login</div>
  }
  return (

  <>
    <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>{' '}
        <div className="flex items-center">
          <input
            type="text"
            value={profileUrl}
            disabled
            className="input input-bordered w-full p-2 mr-2"
          />
          <Button onClick={copyToClipboard}>Copy</Button>
        </div>
      </div>

      <div className="mb-4">
        <Switch
          {...register('acceptMessages')}
          checked={acceptMesages}
          onCheckedChange={handleSwitchChange}
          disabled={iswitchLoading}
        />
        <span className="ml-2">
          Accept Messages: {acceptMesages ? 'On' : 'Off'}
        </span>
      </div>
      <Separator />

      <Button
        className="mt-4"
        variant="outline"
        onClick={(e) => {
          e.preventDefault();
          fetchMessage(true);
        }}
      >
        {isloading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCcw className="h-4 w-4" />
        )}
      </Button>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.length > 0 ? (
          messages.map((message, index) => (
            <MessageCard
              key={String(message._id)}
              message={message}
              onMessageDelete={handleDeleteMessage}
            />
          ))
        ) : (
          <p>No messages to display.</p>
        )}
      </div>
    </div>
  </>
  )
}

export default Dashboard