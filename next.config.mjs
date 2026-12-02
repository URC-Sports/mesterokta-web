/** mesterokta.no: Forsiden («Velg arena») bygges her. Selve Mesterøkta-siden for hvert sted er appen i portalen
 *  (portal.urcsports.no/app), servert under mesterokta.no via rewrite. Appen leser stedet fra stien. */
const APP = 'https://portal.urcsports.no/app';
const PATH = '[a-zA-Z0-9-]+';
export default {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'imusgggkhhizaqlszgln.supabase.co' }] },
  async redirects() {
    return [
      // Gamle lenker: mesterokta.no/?event=trondheim
      { source: '/', has: [{ type: 'query', key: 'event', value: `(?<ev>${PATH})` }], destination: '/:ev', permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: `/mo:yy(\\d{2})/:path(${PATH})`, destination: `${APP}?m=:path&ar=20:yy` },
        { source: `/:path(${PATH})`, destination: `${APP}?m=:path` },
      ],
    };
  },
};
