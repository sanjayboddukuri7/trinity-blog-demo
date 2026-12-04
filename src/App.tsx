import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { BLOGS as LIST } from './blogs';
import { getBlog } from './blogs';
import { useRoute } from './shared';
import { Home } from './Home';
import { BlogHome, PostPage } from './Blog';

function Pages() {
  const [slug, view, id] = useRoute();
  const blog = slug ? getBlog(slug) : undefined;
  if (!blog) return <Home />;
  if (view === 'post') {
    const post = blog.posts.find(p => p.slug === id);
    if (post) return <PostPage key={`${slug}-${id}`} blog={blog} post={post} />;
  }
  const category = view === 'category' && id ? decodeURIComponent(id) : undefined;
  return <BlogHome key={slug} blog={blog} category={category} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="blog" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind })) : []} />
    </>
  );
}
