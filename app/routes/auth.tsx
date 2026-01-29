import { usePuterStore } from "~/lib/puter";
import type { Route } from "./+types/auth";
import { use, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Auth | AI Resume Analyzer" },
    { name: "description", content: "Authentication page for AI Resume Analyzer" },
  ];
}

export default function Auth() {

const {isLoading , auth} = usePuterStore();
const location = useLocation();
const next = location.search.split("next=")[1];
const navigate = useNavigate()

useEffect(() => {
  if (auth.isAuthenticated) {
    navigate(next || "/");
  }
},[auth.isAuthenticated,next]);


    
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex  items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col p-10 bg-white gap-8 rounded-2xl">
            <div className="flex flex-col gap-4 text-center">
                <h1 className="">Welcome to AI Resume Analyzer</h1>
                <h2>Log into your account</h2>
            </div>
            <div className=" text-center flex flex-col items-center">
              {isLoading ? (
                <button className="auth-button animate-pulse" >
                  Singing in...
                </button>
              ) : (
                <>
                {auth.isAuthenticated ? (
                  <button className="auth-button" onClick={() => auth.signOut()}>
                    Sign out
                  </button>
                ) : (<button className="auth-button" onClick={() => auth.signIn()}>
                    Sign in 
                  </button>)}
                </>
              )}

            </div>
        </section>
      </div>
    </main>
  );
}