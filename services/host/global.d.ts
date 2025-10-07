declare module '*.module.scss' {
  interface IClassNames {
    [className: string]: string
  }
  const classNames: IClassNames
  export = classNames
}

declare module '*.jpg'
declare module '*.png'
declare module '*.svg' {
  import React from 'react'
  const SVG: React.FC<React.SVGProps<SVGSVGElement>>
  export default SVG
}

// declare namespace NodeJS {
//   export interface ProcessEnv {
//     NODE_ENV: 'development' | 'production'
//     PORT?: string
//     API_URL?: string
//   }
// }

declare const __IS_DEV__: boolean
