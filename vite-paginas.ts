import path from 'path'
import { createServer, type Plugin, type ViteDevServer } from 'vite'
import { RUTAS } from './src/paginas/rutas'

/**
 * Completa el HTML de las páginas de especialidad, abogados y blog al compilar.
 * Reemplaza <!--pagina:cabecera--> y <!--pagina:cuerpo--> con el contenido de src/paginas/.
 */
export function paginasEstaticas(): Plugin {
  let servidor: ViteDevServer | undefined
  let esBuild = false

  return {
    name: 'paginas-estaticas',
    config(_, { command }) {
      esBuild = command === 'build'
    },
    configureServer(s) {
      servidor = s
    },
    async buildStart() {
      if (!esBuild || servidor) return
      servidor = await createServer({
        configFile: false,
        appType: 'custom',
        logLevel: 'error',
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
        resolve: { alias: { '@': path.resolve(__dirname, './src') } },
        esbuild: { jsx: 'automatic' },
      })
    },
    async buildEnd() {
      if (esBuild) {
        await servidor?.close()
        servidor = undefined
      }
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const ruta = ctx.path.replace(/index\.html$/, '')
        if (!RUTAS.includes(ruta)) return html
        const { renderPagina } = await servidor!.ssrLoadModule('/src/paginas/render.tsx')
        const { cabecera, cuerpo } = renderPagina(ruta)
        return html
          .replace('<!--pagina:cabecera-->', () => cabecera)
          .replace('<!--pagina:cuerpo-->', () => cuerpo)
      },
    },
  }
}

/** Entradas de Rollup para cada ruta: /blog/x/ → blog/x/index.html */
export const entradasEstaticas = Object.fromEntries(
  RUTAS.map((ruta) => [ruta.slice(1, -1).replace(/\//g, '-'), path.resolve(__dirname, `.${ruta}index.html`)]),
)
