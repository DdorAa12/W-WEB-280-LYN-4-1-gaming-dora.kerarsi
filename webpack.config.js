const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js", // point d'entrée
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true, // nettoie dist à chaque build
  },
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif)$/i,
        type: "asset/resource", // gère les images
      },
      {
        test: /\.json$/,
        type: "json", // gère les maps .json de Tiled
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
      }
    ],
  },
  devServer: {
    static: "./dist", // dossier à servir
    open: true,       // ouvre le navigateur auto
    hot: true,        // hot reload
    port: 8082,       // port localhost
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html", // ton template HTML
    }),
  ],
  mode: "development", // mode par défaut
};
