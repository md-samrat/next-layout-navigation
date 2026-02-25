type Props = {
  params: Promise<{ href: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function SinglePost({ params, searchParams }: Props) {
  const { href } = await params;
  const query = await searchParams;

  return (
    <div>
      <h1>Single Post Detail Page</h1>
      <p>About : {href}</p>

      <ul>
        {Object.entries(query).map(([key, value]) => (
          <li key={key}>
            {key} : {Array.isArray(value) ? value.join(",") : value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SinglePost;
