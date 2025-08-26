import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
// import { User } from "next-auth";
export async function POST(request:Request) {
    await dbConnect()
 const session=   await getServerSession(authOptions)
 const user=session?.user 
 //check user exisits
 if (!session||!session?.user){
      console.error("Not Authenticated")
        return Response.json({
            success:false,
            message:"Not Authenticated"
        },
        {
            status:401
        }
    )
 }
 const userID=user?._id;
 const {acceptMessages}=await request.json() 
 try{
const updatedUser=UserModel.findOneAndUpdate(
    {userID},
    {acceptMessages},
    {new:true}
)
if(!updatedUser){
            return Response.json({
            success:false,
            message:"Failed to update user"
        },
        {
            status:500
        }
    )
}
        return Response.json({
            success:true,
            message:"Message acceptance status updated",
            updatedUser
        },
        {
            status:200
        }
    )
 }catch(error){
       console.error("Failed to update user status to accept  messages")
        return Response.json({
            success:false,
            message:"Failed to update user status to accept  messages"
        },
        {
            status:500
        }
    )
 }


}//Updating meesage status



export async function GET(request:Request) {
    await dbConnect()
 const session=   await getServerSession(authOptions)
 const user=session?.user 
 //check user exisits
 if (!session||!session?.user){
      console.error("Not Authenticated")
        return Response.json({
            success:false,
            message:"Not Authenticated"
        },
        {
            status:401
        }
    )
 }
 const userID=user?._id;
try {
     const foundUser =await UserModel.findById(
        userID
     ) 
     if(!foundUser){
                return Response.json({
                success:false,
                message:"Failed to found the user",
                foundUser
            },
            {
                status:404
            }
        )
    }
      return Response.json({
                success:true,
                isAcceptingMessages:foundUser.isAcceptingMessages,
                message:"Got the message status",
                foundUser
            },
            {
                status:200
            }
        )
    
} catch (error) {
     console.error("Error in getting message acceptance status")
        return Response.json({
            success:false,
            message:"Failed to update user status to accept  messages"
        },
        {
            status:500
        }
    )
}


}
// 