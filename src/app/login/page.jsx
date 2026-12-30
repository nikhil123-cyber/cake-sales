"use client";
import { useState,useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";   

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();



    const { data: session } = authClient.useSession();

    
  useEffect(() => {
    if (session) router.replace("/");
  }, [session, router]);

 

   async function handleLogin() {
    setError("");

    const { error: loginError } = await authClient.signIn.email({
      email,
      password,
    });

    if (loginError) {
      setError(loginError.message);
      return;
    }

      router.replace("/");
  }

  return (
    <div className="max-w-sm mx-auto p-6 flex flex-col gap-3">
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} className="border p-3 rounded" />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} className="border p-3 rounded" />
      {error && <p className="text-red-600">{error}</p>}
      <button onClick={handleLogin} className="bg-green-900 text-white p-3 rounded">
        Log in
      </button>
    </div>
  );
}