"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'


function Navbar() {
  const navItems = [
    {name:"Home",path:'/'},
    {name:"About",path:'/about'},
    {name:"Contact",path:'/contact'},
    {name:"Blog",path:'/blog'},
    {name:"Posts",path:'/posts'}
  ]
  const pathname = usePathname();
  // console.log(pathname)
  return (
    <nav className='flex items-center justify-between border-b p-6 w-11/12 mx-auto' >
      <div>Logo</div>
      <ul className='flex items-center gap-4'>
        {
          navItems.map((item,idx)=>{
            const isActive = pathname === item.path
            return (
              <li key={idx}><Link className={`${isActive ? "text-white font-bold":"text-gray-600 font-thin"}`} href={item.path}>{item.name}</Link></li>
            )
          })
        }
      </ul>
    </nav>
  )
}

export default Navbar