import UserModel from "@/model/User";
import connectDB from "@/lib/connectDB";
import bycrypt from "bcryptjs";

import { sendVerificationEmail } from "@/helper/sendVerificationEmail";
import { json, success } from "zod";

export async function POST(request: Request) {
  await connectDB();
  try {
    const { username, email, password } = await request.json();

    const existingUserByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingUserByUsername) {
      return Response.json({
        success: false,
        messege: "Username is already taken"
      },{status: 400})
    }

    const existingUserByEmail = await UserModel.findOne({email})

    const  verifyCode = Math.floor(100000 + Math.random() * 900000).toString()

    if(existingUserByEmail){
        if(existingUserByEmail.isVerified){
            return Response.json({
            success: false,
            messege: "User Already Exist With This Email"
            },{status: 400})
        }else {
            const hashPassword = await bycrypt.hash(password, 10)
            existingUserByEmail.password = hashPassword;
            existingUserByEmail.verifyCode = verifyCode;
            existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000)
            await existingUserByEmail.save()
        }
    }else {
        const hashPassword = await bycrypt.hash(password, 10)
        const expiryDate = new Date()
        expiryDate.setHours(expiryDate.getHours() + 1)

        const newUser = new UserModel({
              username,
              email,
              password: hashPassword,
              verifyCode,
              verifyCodeExpiry: expiryDate,
              isVerified: false,
              isAcceptingMessages: true,
              messages: []
        })

        await newUser.save()
    }

    //Send Verification Email
    const emailRespone = await sendVerificationEmail(username, email, verifyCode)

    if(!emailRespone.success){
        return Response.json({
        success: false,
        messege: emailRespone.message
        },{status: 500})
    }

    return Response.json({
    success: true,
    mssege: "User Registerd Successfully Please Verify your Email"
    },{status: 201})

  } catch (error) {
    console.log("Error Registering User", error);
    return Response.json(
      { message: "Error Registering User" },
      { status: 500 },
    );
  }
}
