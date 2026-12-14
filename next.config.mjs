/** @type {import('next').NextConfig} */
export default {
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/sobre-nos', destination: '/sobre', permanent: true },
      { source: '/about', destination: '/sobre', permanent: true },
      { source: '/contact', destination: '/contato', permanent: true },
      { source: '/insights', destination: '/blog', permanent: true },
      { source: '/material-technologies', destination: '/cursos', permanent: true },
      { source: '/author/alexandre', destination: '/blog', permanent: true },
    ];
  },
};
