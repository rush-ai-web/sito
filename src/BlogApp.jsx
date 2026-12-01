import BlogPost from './components/blog/BlogPost';
import BlogIndex from './components/blog/BlogIndex';

/* Un solo bundle per tutte le pagine del blog (post singoli, indice,
   pagine categoria): legge window.__RUSH_BLOG__ (iniettato dallo script
   di build) e sceglie cosa renderizzare, come un router senza router. */
export default function BlogApp({ data }) {
  if (data.type === 'post') return <BlogPost post={data.post} />;
  return <BlogIndex posts={data.posts} activeSector={data.sector || null} />;
}
