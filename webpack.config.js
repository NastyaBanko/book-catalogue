const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env, argv) => ({
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: '', // relative paths work on any hosting
    clean: true,
  },
  devtool: argv.mode === 'development' ? 'eval-source-map' : false,
  module: {
    rules: [
      // CSS is read as text and inlined into the HTML by the template
      { test: /\.css$/, type: 'asset/source' },
      // Icons are copied to dist/assets
      { test: /\.svg$/, type: 'asset/resource', generator: { filename: 'assets/[name][ext]' } },
    ],
  },
  plugins: [new HtmlWebpackPlugin({
    template: './src/index.html',
    minify: argv.mode === 'production' && { collapseWhitespace: true, removeComments: true, minifyCSS: true },
  })],
  devServer: { port: 3000, open: true, watchFiles: ['src/index.html'] },
});
