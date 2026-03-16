"use client"

import axios from "axios"

export default function () {
    return <div className="w-screen h-screen items-center flex justify-center ">
        <div className="flex border p-5 flex-col gap-3.5">
            <input type="text" placeholder="username" ></input>
            <input type="text" placeholder="password" ></input>

            <button onClick={()=>{
                axios.post("http://localhost/api/v1/sigin")
            }}>Signin</button>
        </div>
    </div>
}