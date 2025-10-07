import 'webpack-dev-server'
// import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'
import ReactRefreshTypeScript from 'react-refresh-typescript'
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'
import { Configuration } from 'webpack'

export function development(env: NodeJS.ProcessEnv) {
  const config: Configuration = {
    mode: 'development',
    module: {
      rules: [
        {
          test: /\.s[ac]ss$/i,
          use: [
            'style-loader',
            {
              loader: 'css-loader',
              options: {
                modules: {
                  namedExport: false,
                  localIdentName: '[path][name]__[local]'
                }
              }
            },
            'sass-loader'
          ]
        },
        {
          exclude: /node_modules/,
          test: /\.tsx?$/,
          use: [
            {
              loader: 'ts-loader',
              options: {
                transpileOnly: true,
                getCustomTransformers: () => ({
                  before: [ReactRefreshTypeScript()]
                })
              }
            }
          ]
        }
      ]
    },
    devtool: 'inline-source-map', // опция управляет тем как будут формироваться source map для отладки(чтобы код был читабельный)
    devServer: {
      port: env.PORT ?? 3000,
      open: true,
      historyApiFallback: true,
      hot: true
      // proxy: {
      //   '/remoteEntry.js': 'http://localhost:3001',
      //   '/remoteEntry.js': 'http://localhost:3002'
      // }
    },
    plugins: [
      // new ForkTsCheckerWebpackPlugin(), // выносит проверку типов в отдельный процесс
      new ReactRefreshWebpackPlugin()
    ]
  }
  return config
}
