module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Add resolution fallback for jsx-runtime issue with React 17 + newer libraries
      webpackConfig.resolve = {
        ...webpackConfig.resolve,
        alias: {
          ...webpackConfig.resolve.alias,
          'react/jsx-runtime.js': 'react/jsx-runtime',
          'react/jsx-dev-runtime.js': 'react/jsx-dev-runtime'
        }
      };

      webpackConfig.module.rules.push({
        test: /\.m?js/,
        resolve: {
          fullySpecified: false
        }
      });
      return webpackConfig;
    },
  },
};
