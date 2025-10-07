import merge from 'webpack-merge'
import * as dotenv from 'dotenv'
import path from 'path'
import { BuildPaths, common, development, production } from '@packages/build-config'
import webpack from 'webpack'
import packageJson from './package.json'
dotenv.config({ path: '.env.development' })
import HtmlWebpackPlugin from 'html-webpack-plugin'
import ReactRefreshTypeScript from 'react-refresh-typescript'
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'

type EnvParams = {
  mode: 'development' | 'production'
  analyzer: boolean
}

const paths: BuildPaths = {
  output: path.resolve(__dirname, 'build'),
  entry: path.resolve(__dirname, 'src', 'index.tsx'),
  html: path.resolve(__dirname, '', 'index.html'),
  public: path.resolve(__dirname, 'public'),
  publicOutput: 'http://localhost:5005/',
  src: path.resolve(__dirname, 'src')
}

export default (env: EnvParams) => {
  const isDev = env.mode === 'development'
  const config = common(process.env, paths)

  const shopRemoteUrl = `http://localhost:3001`
  const adminRemoteUrl = `http://localhost:3002`

  config.plugins.push(
    new webpack.container.ModuleFederationPlugin({
      name: 'host',
      remotes: {
        shop: `shop@${shopRemoteUrl}/remoteEntry.js?v=${new Date().getTime()}`,
        admin: `admin@${adminRemoteUrl}/remoteEntry.js?v=${new Date().getTime()}`
      },
      shared: {
        ...packageJson.dependencies,
        react: {
          singleton: true,
          requiredVersion: packageJson.dependencies['react']
        },
        'react-router-dom': {
          singleton: true,
          requiredVersion: packageJson.dependencies['react-router-dom']
        },
        'react-dom': {
          singleton: true,
          requiredVersion: packageJson.dependencies['react-dom']
        }
      }
    })
  )

  if (isDev) {
    dotenv.config({ path: '.env.development' })
    return merge([config, development(process.env)])
  } else {
    dotenv.config({ path: '.env.production' })
    return merge([config, production({ analyzer: env.analyzer, env: process.env }, paths)])
  }

  // return {
  //   entry: paths.entry,
  //   mode: 'development',
  //   devServer: {
  //     // static: path.join(__dirname, 'dist'),
  //     port: 3000,
  //     open: true,
  //     historyApiFallback: true,
  //     hot: true
  //   },
  //   output: {
  //     filename: '[name].[contenthash].js', // dynamic name so that the browser does not cache the file
  //     publicPath: 'auto',
  //     // path: paths.output,
  //     clean: true // clean bundle file before creating new
  //   },
  //   // optimization: {
  //   //   runtimeChunk: 'single'
  //   // },
  //   module: {
  //     rules: [
  //       {
  //         test: /\.(png|jpg|jpeg|gif)$/i,
  //         type: 'asset/resource'
  //       },
  //       {
  //         test: /\.(woff|woff2|eot|ttf|otf)$/i,
  //         type: 'asset/resource'
  //       },
  //       {
  //         test: /\.svg$/i,
  //         issuer: /\.[jt]sx?$/,
  //         use: [{ loader: '@svgr/webpack', options: { icon: true } }]
  //       },
  //       {
  //         test: /\.s[ac]ss$/i,
  //         use: [
  //           'style-loader',
  //           {
  //             loader: 'css-loader',
  //             options: {
  //               modules: {
  //                 namedExport: false,
  //                 localIdentName: '[path][name]__[local]'
  //               }
  //             }
  //           },
  //           'sass-loader'
  //         ]
  //       },
  //       {
  //         exclude: /node_modules/,
  //         test: /\.tsx?$/,
  //         use: [
  //           {
  //             loader: 'ts-loader',
  //             options: {
  //               transpileOnly: true,
  //               getCustomTransformers: () => ({
  //                 before: [ReactRefreshTypeScript()]
  //               })
  //             }
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   resolve: {
  //     extensions: ['.tsx', '.ts', '.js'],
  //     alias: {
  //       '@': paths.src
  //     }
  //   },
  //   plugins: [
  //     // To learn more about the usage of this plugin, please visit https://webpack.js.org/plugins/module-federation-plugin/
  //     new webpack.container.ModuleFederationPlugin({
  //       name: 'host',
  //       filename: 'remoteEntry.js',
  //       remotes: {
  //         app2: `app2@http://localhost:3001/remoteEntry.js`
  //         // admin: `admin@${adminRemoteUrl}/remoteEntry.js?v=${new Date().getTime()}`
  //       },
  //       shared: {
  //         react: { singleton: true },
  //         'react-dom': { singleton: true },
  //         '@packages/shared': { singleton: true },
  //         '@packages/build-config': { singleton: true }
  //       }
  //     }),
  //     new HtmlWebpackPlugin({
  //       template: paths.html
  //     }),
  //     new ReactRefreshWebpackPlugin()
  //   ]
  // }
}
