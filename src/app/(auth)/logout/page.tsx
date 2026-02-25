"use client"

import { useRouter } from "next/navigation"

function LogOut() {
    const router = useRouter()
    const handleLogout = () =>{
        router.push('/')
    }
  return (
    <div>
        <button onClick={handleLogout}>LogOut</button>
    </div>
  )
}

export default LogOut