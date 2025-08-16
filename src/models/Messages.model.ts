import mongoose ,{Schema,Document, mongo} from "mongoose";
export interface Message extends Document{
    content:string,
    createdAt:Date
}
 export const MessageSchema:Schema<Message>=new Schema({

content:{
    type:String,
    required:true,
}
,
createdAt:{
    type:Date,
    required:true,
    default:Date.now
}

})

const MessagesModel=(mongoose.models.Messagesa as  mongoose.Model<Message> )||mongoose.model<Message>("Messages",MessageSchema)
export default MessagesModel
