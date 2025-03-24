const path = require('path')
const TerserPlugin = require("terser-webpack-plugin")

module.exports = {
  reactScriptsVersion: 'react-scripts',
  style: {
    sass: {
      loaderOptions: {
        sassOptions: {
          includePaths: ['node_modules', 'src/assets']
        }
      }
    },
    postcss: {
      plugins: [require('postcss-rtl')()]
    }
  },
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      if (env === 'production') {
        webpackConfig.optimization = {
          ...webpackConfig.optimization,
          minimize: true, // Включает минификацию
          minimizer: [
            new TerserPlugin({
              cache: true,
              parallel: true,
              terserOptions: {
                compress: {
                  drop_console: true, // Удаляет console.log
                  drop_debugger: true,
                },
                format: {
                  comments: false, // Удаляет комментарии
                },
              },
              extractComments: false, // Не создаёт отдельные файлы с комментариями
            }),
          ],
        };

        webpackConfig.devtool = false
      }

      // Add a rule to handle .mjs files
      webpackConfig.module.rules.push({
        test: /\.mjs$/,
        include: /node_modules/,
        type: 'javascript/auto',
      });

      // webpackConfig.module.rules.push({
      //   test: /\.js$/,
      //   include: /node_modules/,
      //   loader: 'url-loader',
      //   type: 'javascript/auto',
      // });

      // const oneOfRule = webpackConfig.module.rules.find(rule => Array.isArray(rule.oneOf)).oneOf;
      // const babelLoader = oneOfRule.find(
      //   rule => rule.loader && rule.loader.includes("babel-loader")
      // );
      
      // babelLoader.include = [
      //   babelLoader.include,
      //   ...excalidrawAndRadixIncludes,
      // ];

      return webpackConfig;
    },
    alias: {
      '@src': path.resolve(__dirname, 'src'),
      '@assets': path.resolve(__dirname, 'src/@core/assets'),
      '@components': path.resolve(__dirname, 'src/@core/components'),
      '@layouts': path.resolve(__dirname, 'src/@core/layouts'),
      '@store': path.resolve(__dirname, 'src/redux'),
      '@styles': path.resolve(__dirname, 'src/@core/scss'),
      '@configs': path.resolve(__dirname, 'src/configs'),
      '@utils': path.resolve(__dirname, 'src/utility/Utils'),
      '@hooks': path.resolve(__dirname, 'src/utility/hooks')
    }
  },
  babel: {
    plugins: [
      "@babel/plugin-proposal-nullish-coalescing-operator",
      "babel-plugin-transform-import-meta"
    ],
  }
}
