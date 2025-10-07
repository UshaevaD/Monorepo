import merge from 'webpack-merge'
import * as dotenv from 'dotenv'
import path from 'path'
import { BuildPaths, common, development, production } from '@packages/build-config'
import packageJson from './package.json'
import webpack from 'webpack'
dotenv.config({ path: '.env.development' })

type EnvParams = {
  mode: 'development' | 'production'
  analyzer: boolean
}

const paths: BuildPaths = {
  output: path.resolve(__dirname, 'build'),
  entry: path.resolve(__dirname, 'src', 'index.tsx'),
  html: path.resolve(__dirname, '', 'index.html'),
  public: path.resolve(__dirname, 'public'),
  publicOutput: 'http://localhost:3002/',
  src: path.resolve(__dirname, 'src')
}

export default (env: EnvParams) => {
  const isDev = env.mode === 'development'

  const config = common(process.env, paths)

  config.plugins.push(
    new webpack.container.ModuleFederationPlugin({
      name: 'admin',
      filename: 'remoteEntry.js',
      exposes: {
        './routers': './src/routers.tsx'
      },
      shared: {
        ...packageJson.dependencies,
        react: {
          eager: true,
          singleton: true,
          requiredVersion: packageJson.dependencies['react']
        },
        'react-router-dom': {
          eager: true,
          singleton: true,
          requiredVersion: packageJson.dependencies['react-router-dom']
        },
        'react-dom': {
          eager: true,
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
}
