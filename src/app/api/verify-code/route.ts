import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import {z} from 'zod'
import { verifySchema } from "@/schema/verifySchema";
// const VerifyQuerySchema=z.object({
//     code:verifySchema
// })

export async function POST(request:Request) {
    await dbConnect()
    try {
        const {username,code}=await request.json()
        console.log("CodeL",code)
        const queryParam={
    code:code
}
const result=verifySchema.safeParse(queryParam)

if(!result.success){
    const formatedErrors=z.treeifyError(result.error)
    const VerifyError=formatedErrors.properties?.code?.errors||[]
       return Response.json({
            success:false,
            message:VerifyError?.length>0? VerifyError.join(","): "Invalid query parameters",
        },
    {
        status:400
    }
    )
}
         const decodedUsername= decodeURIComponent(username)
       const user= await UserModel.findOne({username:decodedUsername})
       if(!user){
          console.error("User not found")
        return Response.json({
            success:false,
            message:"User not found"
        },
        {
            status:500
        }
    )
       }
       const isCodeValid=user.verifyCode==code
       const isCodeNotExpired=new Date(user.verifyCodeExpiry)>new Date()
       if(isCodeValid&&isCodeNotExpired){
        user.isVarified=true
        await user.save()
        return Response.json({
            success:true,
            message:"Account is verified  successfully "
        },
        {
            status:200
        })
       }else if(!isCodeNotExpired){
        return Response.json({
            success:false,
            message:"Verification Cdoe has expired ,please signup again to get  a new code"
        },
        {
            status:400
        }
    )
       }
       else if(!isCodeValid){
        return Response.json({
            success:false,
            message:"Wrong Code"
        },
        {
            status:500
        }
    )
       }
    } catch (error) {
          console.error("Error verifying user:",error)
        return Response.json({
            success:false,
            message:"Error verifying user"
        },
        {
            status:500
        }
    )
        
    }
}