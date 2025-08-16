import {z} from 'zod'
export  const usernameValidation=z.
string()
.min(2,"Username must be atleast 2 charachters")
.max(20,"Username  must no more than  20 chrachters")
.regex(/^[a-zA-Z0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Username must not contain special charachters")

export const signUpSchema=z.object({
    username:usernameValidation,
    email:z.string().email({message:"Invalid Email "}),
    password:z.string().min(6,{message:"password must be at least 6 charachters"}).max(20,{message:"Passeord must no more than 20 charachters"})
})