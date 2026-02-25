import { Metadata } from 'next'
import React from 'react'
type Props = {
    params:Promise<{id:string}>
}

export async function generateMetadata(
  { params,  }: Props,
  
): Promise<Metadata> {
  const {id} = await params
 
  // fetch post information
//   const post = await fetch(`https://api.vercel.app/blog/${slug}`).then((res) =>
//     res.json()
//   )
 
  return {
    title: `Blog - ${id}`,
    description: `This is blog ${id}`,
  }
}


async function SingleBlog({params}:Props) {
    const {id} = await params
  return (
    <div>Blog details : {id}</div>
  )
}

export default SingleBlog