export interface BuildPaths {
  entry: string
  html: string
  public: string
  publicOutput: string
  output: string
  src: string
}

export interface EnvVariables {
  analyzer?: boolean
  env: NodeJS.ProcessEnv
}
