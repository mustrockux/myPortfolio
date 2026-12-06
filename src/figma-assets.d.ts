// Vite resolves these original Figma Make asset imports in vite.config.ts.
declare module 'figma:asset/*' {
  const url: string
  export default url
}
