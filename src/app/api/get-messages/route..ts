import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import mongoose from "mongoose";
// import { User } from "next-auth";
export async function GET(request: Request) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  const user = session?.user;
  //check user exisits
  if (!session || !session?.user) {
    console.error("Not Authenticated");
    return Response.json(
      {
        success: false,
        message: "Not Authenticated",
      },
      {
        status: 401,
      }
    );
  }
  const userId = new mongoose.Types.ObjectId(user?._id);
  try {
    const user=await UserModel.aggregate([
        {$match:{id:userId}},
        {$unwind:'$messages'},
        {$sort:{'messages.createdAt':-1}},
        {$group:{_id:'_id',messages:{$push:'messages'}}}
    ])
    if(!user||user.length===0){
            return Response.json(
      {
        success: false,
        message: "User Not Found",
      },
      {
        status: 404,
      }
    );
    }
      return Response.json(
      {
        success: true,
        message: user[0].messages,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
      console.log("An Unexpected Error occured",error)
  return Response.json({
            success:false,
            message:"An Unexpected Error occure"
        },
        {
            status:500
        }
    )
  }
}
