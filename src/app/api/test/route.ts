import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/posts?_embed&per_page=3`
  );
  const posts = await res.json();
  
  return NextResponse.json({ 
    posts: posts.map((post: any) => ({ 
      title: post.title.rendered,
      slug: post.slug,
    }))
  });
}