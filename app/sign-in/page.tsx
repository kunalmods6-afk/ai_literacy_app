import type { Metadata } from "next";
import ChildSignIn from "@/components/accounts/ChildSignIn";

export const metadata: Metadata = {
  title: "Sign in · Alzara",
};

export default function SignInPage() {
  return (
    <div data-page data-unit={1}>
      <ChildSignIn />
    </div>
  );
}
