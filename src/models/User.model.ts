import mongoose ,{Schema,Document} from "mongoose";
import { Message,MessageSchema} from "./Messages.model";
export interface User extends Document{
    username:string,
    email:string,
    password:string,
    verifyCode:string,
    verifyCodeExpiry:Date,
    isVarified:boolean,
    isAcceptingMessages:boolean,
    messages:Message[]
}


const UserSchemea:Schema<User>=new Schema({
username:{
    type:String,
    required:[true,"User Name Is Requires"],
    trim:true,
    unique:true,
},
email:{
    type:String,
    required: [true,"Email is required"],
    unique:true,
    match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "please  use a valid email address"],

},
password:{
    type:String,
    required:[true,"Password is required"],   
},
verifyCode:{
    type:String,
    required:[true,"Varify Code is required"]
},
verifyCodeExpiry:{
    type:Date,
    required:[true,"Varify Code expairy is required"]
},
isVarified:{
    type:Boolean,
    default:false
},
isAcceptingMessages:{
    type:Boolean,
    default:true
},
messages:[MessageSchema]

})
const UserModel=(mongoose.models.User as mongoose.Model<User>)||mongoose.model<User>("User",UserSchemea)
export default UserModel