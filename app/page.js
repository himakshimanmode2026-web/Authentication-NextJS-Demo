"use client";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <>
    <div>
    <h1 style={{ textAlign: "center", paddingTop: "50px" }}>LOGIN ON GITHUB-</h1>
    <p style={{ textAlign: "center" }}>Click the button below to sign in with your GitHub account.</p>
    </div>
    <div style={{ display: "flex", justifyContent: "center", paddingTop: "100px" }}>
      <button
        onClick={() => signIn("github")}
        style={{
          background: "black",
          color: "white",
          padding: "10px 20px",
          borderRadius: "8px",
        }}
      >
        Sign in with GitHub
      </button>
    </div>
    </>
  );
}
