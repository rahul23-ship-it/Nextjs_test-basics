"use client" ;

import axios from "axios"
import { useRouter } from "next/navigation";
import { useRef } from "react"

export default function Signup() {

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const router = useRouter() ; // to switch to new page 

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <div className="flex border p-5 flex-col gap-3.5">
                <input type="text" placeholder="username" ref={usernameRef}/>
                <input type="password" placeholder="password" ref={passwordRef}/>

                <button onClick={async () => {

                    const username = usernameRef.current?.value;
                    const password = passwordRef.current?.value;

                    await axios.post("/api/v1/signup", {
                        username,
                        password
                    });

                    router.push("/signin")

                }}>Signup</button>
            </div>
        </div>
    )
}