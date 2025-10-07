import { Configuration } from 'webpack'
import 'webpack-dev-server'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer'
import path from 'path'
import CopyPlugin from 'copy-webpack-plugin'
import { BuildPaths, EnvVariables } from './types'

export const production = (env: EnvVariables, paths?: BuildPaths) => {
  const config: Configuration = {
    mode: 'production',
    module: {
      rules: [
        // порядок правил имеет значение, потому что более ранние правила могут модифицировать модули и в следствии они обработаются некорректно
        {
          test: /\.s[ac]ss$/i,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                modules: {
                  namedExport: false,
                  localIdentName: '[hash:base64:8]'
                }
              }
            },
            'sass-loader'
          ]
        },
        {
          test: /\.[jt]sx?$/,
          use: [
            {
              loader: 'ts-loader',
              options: {
                transpileOnly: true // this option turns off type checking
              }
            }
          ],
          exclude: /node_modules/
        }
      ]
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: 'css/[name].[contenthash:8].css',
        chunkFilename: 'css/[name].[contenthash:8].css'
      }),
      env?.analyzer && new BundleAnalyzerPlugin(),
      new CopyPlugin({
        // копирует вложенные файлы из папки public
        patterns: [{ from: path.resolve(paths.public, 'locales'), to: path.resolve(paths.output, 'locales') }]
      })
    ]
  }

  return config
}
