import Link from "next/link";

function Posts() {
  const posts = [
    { id: 1, title: "Mastering Type Script(TS)", href: "/posts/ts-mastering" },
    { id: 2, title: "Mastering Next.js ", href: "/posts/next.js-mastering" },
    { id: 3, title: "Mastering Vue.js", href: "/posts/vue.js-mastering" },
  ];
  return (
    <div>
      <ul>
        {posts.map((post, idx) => (
          <li key={idx}>
            <Link href={post.href}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
