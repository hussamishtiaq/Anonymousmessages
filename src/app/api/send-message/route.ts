import UserModel from "@/models/User.model";
import dbConnect from "@/lib/dbConnect";
import { Message } from "@/models/Messages.model";
import { create } from "domain";
export async function POST(request:Request) {
    await dbConnect()
    const {username,content}=await request.json()
    try{
const user=await UserModel.findOne({username})
if(!user){
     return Response.json({
            success:false,
            message:"User Not Found"
        },
        {
            status:404
        }
    )
}
if(!user.isAcceptingMessages){
      return Response.json({
            success:false,
            message:"User is Not Accepting Messages"
        },
        {
            status:403
        }
    )
}
const newMessages={content,createdAt:new Date()}
user.messages.push(newMessages as Message)
await user.save()
  return Response.json({
            success:true,
            message:"Message Sent Successfully"
        },
        {
            status:200
        }
    )
}
    
    catch(error){
        console.log("Error Adding Messages",error)
  return Response.json({
            success:false,
            message:"Internal Server Error"
        },
        {
            status:500
        }
    )

    }
}

