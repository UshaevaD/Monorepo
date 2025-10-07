import HtmlWebpackPlugin from 'html-webpack-plugin'
import Dotenv from 'dotenv-webpack'

import 'webpack-dev-server'
import { DefinePlugin } from 'webpack'
import { BuildPaths } from './types'
// import { remoteDataTestBabelPlugin } from 'remoteDataTestBabelPlugin'

export function common(env: NodeJS.ProcessEnv, paths?: BuildPaths) {
  const dotenvFilename = {
    production: '.env.production',
    development: '.env.development'
  }

  const pathEnv = dotenvFilename[env.NODE_ENV as keyof typeof dotenvFilename] || '.env.production'

  return {
    entry: paths.entry,
    output: {
      filename: '[name].[contenthash].js', // dynamic name so that the browser does not cache the file
      path: paths.output,
      clean: true // clean bundle file before creating new
      // publicPath: 'auto'
      //paths.publicOutput
    },
    // optimization: {
    //   runtimeChunk: 'single'
    // },
    module: {
      rules: [
        {
          test: /\.(png|jpg|jpeg|gif)$/i,
          type: 'asset/resource'
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource'
        },
        {
          test: /\.svg$/i,
          issuer: /\.[jt]sx?$/,
          use: [{ loader: '@svgr/webpack', options: { icon: true } }]
        }
      ]
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
      alias: {
        '@': paths.src
      }
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: paths.html
        // publicPath: '/'
      }),
      new Dotenv({
        path: pathEnv
      })
      // new DefinePlugin({
      //   __IS_DEV__: JSON.stringify(env.NODE_ENV === 'development')
      // })
    ]
  }
}
