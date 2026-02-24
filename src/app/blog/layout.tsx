function BlogLayout({children}:{children:React.ReactNode}) {
  return (
    <div className="grid grid-cols-12 p-2  h-screen">
        <aside className="col-span-3 border">
            Aside
        </aside>
        <main className="col-span-9 border">{children}</main>
    </div>
  )
}

export default BlogLayout