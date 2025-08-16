import { sendVerificationEmail } from "@/helper/sendVerificationemail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import bcrypt from "bcryptjs";
import { success } from "zod";
sendVerificationEmail;
export async function POST(request: Request) {
  await dbConnect();
  try {
    const { username, email, password } = await request.json();
    //Checking is Username exists if exists tell him that he username exits 
    const existingUserVerificatioByUserName = await UserModel.findOne({
      username,
      isVerified: true,
    });
    if (existingUserVerificatioByUserName) {
      return Response.json(
        {
          success: false,
          message: "Username alreday exist",
        },
        { status: 400 }
      );
    }
    //
      //Checking is Email exists if not exists create a new user
    const existingUserVerificatioByEmail=await UserModel.findOne({
        email
    })
    const verifyCode=Math.floor(100000+Math.random()*900000).toString()
    if(existingUserVerificatioByEmail){
if(existingUserVerificatioByEmail.isVarified){
return Response.json(
      {
          success: false,
          message: "User already exists with this email",
        },
        {
            status:400
        }
)
}
else{
 const hashedPassword=await bcrypt.hash(password,10)
 existingUserVerificatioByEmail.password=hashedPassword
 existingUserVerificatioByEmail.verifyCode=verifyCode
 existingUserVerificatioByEmail.verifyCodeExpiry=new Date(Date.now()+3600000)
 await existingUserVerificatioByEmail.save()
}
    }
    else{
        //creating a user
const hashedPassword=await bcrypt.hash(  password,10)//encrypting  the password
const expiryDate=new Date()
expiryDate.setHours(expiryDate.getHours()+1)
const newUser=new UserModel({
      username,
        email,
        password:hashedPassword,
        verifyCode,
        verifyCodeExpiry:expiryDate,
        isVarified:false,
        isAcceptingMessages:true,
        messages:[]
})
await newUser.save()//new user saved
//send verification code
const emailResponse=await sendVerificationEmail(
    email,//sending code to the new register email
    username,//mentioning with its user name
    verifyCode//and the otp or verification code we sent to user to verify that he is the one who is trying to sigup
)
if (!emailResponse.success){
return Response.json(
      {
          success: false,
          message: emailResponse.message,
        },
        {
            status:500
        }
)
}
return Response.json(
      {
          success: true,
          message: "User Registered scuccessfully,Please verify your email",
        },
        {
            status:201
        }
)
    }
  } catch (error) {
    console.log("Error Registering user", error);
    return Response.json(
      {
        success: false,
        message: "Error registering user ",
      },
      {
        status: 500,
      }
    );
  }
}
