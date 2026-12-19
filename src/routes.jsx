import Layout from './components/Layout';
import About from './pages/About';
import Featured from './pages/Featured';
import Writings from './pages/Writings';
import Article from './pages/Article';
import NotFound from './pages/NotFound';
import { publishedPosts } from './data/posts';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/components/Layout.jsx',
    children: [
      { index: true, Component: About },
      { path: 'about', Component: About },
      { path: 'featured', Component: Featured },
      { path: 'writings', Component: Writings },
      {
        path: 'writings/:id',
        Component: Article,
        getStaticPaths: () => publishedPosts.map((post) => `writings/${post.id}`),
      },
      { path: '*', Component: NotFound },
    ],
  },
];
