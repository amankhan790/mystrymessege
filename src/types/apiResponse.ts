import { resend } from "@/lib/resend";
import { Messege } from "@/model/User";
import verificationEmail from "../../emails/verificationEmail";

export interface ApiResponse {
  success: boolean;
  message: string;
  isAcceptingMessage?: boolean;
  messages?: Array<Messege>;
}


