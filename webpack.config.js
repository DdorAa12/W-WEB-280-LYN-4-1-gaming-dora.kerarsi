const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js", // point d'entrée
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true, // nettoie dist à chaque build
  },
  devServer: {
    static: "./dist", // dossier à servir
    open: true,       // ouvre le navigateur auto
    hot: true,        // hot reload
    port: 8080,       // port localhost
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html", // ton template HTML
    }),
  ],
  mode: "development", // mode par défaut
};
