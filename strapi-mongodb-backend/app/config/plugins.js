module.exports = ({ env }) => ({
  graphql: {
    playgroundAlways: false,
    apolloServer: {
      introspection: env('NODE_ENV') !== 'production'
    }
  }
});
