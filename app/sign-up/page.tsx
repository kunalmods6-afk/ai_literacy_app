import type { Metadata } from "next";
import SignUp from "@/components/accounts/SignUp";

export const metadata: Metadata = {
  title: "Make an account · Alzara",
};

export default function SignUpPage() {
  return (
    <div data-page data-unit={1}>
      <SignUp />
    </div>
  );
}
