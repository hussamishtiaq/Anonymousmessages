export const runtime = "nodejs"; // Force Node.js runtime
import { resend } from "@/lib/resend";
import VerificationEmail from "../../emails/VerificationEmail";
import { ApiResponse } from "@/types/APIREsponse";
export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    console.log("Email TO:",email)
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Annoynoumus Verification Code",
      react: VerificationEmail({ username, otp: verifyCode }),
    });

    return {
      success: true,
      message: "Verification Email is send successfully",
    };
  } catch (emailError) {
    console.error("Error Sending Verification Email", emailError);
    return { success: false, message: "Failed to send Verification email" };
  }
}
