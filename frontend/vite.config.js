import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

/**
 * Plugin de desarrollo: hace que `/json/libros` responda con el archivo `public/json/libros.json`.
 * Por que: los servicios arman sus URLs como `${BASE_URL}/libros` (igual que se haria con una API real), pero los
 * datos de prueba son archivos .json estaticos. Al pasar a una API real este plugin deja de hacer falta
 * (alcanza con cambiar BASE_URL, ver src/config/api.js).
 * Solo reescribe URLs que empiezan con /json/ y no tienen extension, el resto no se toca.
 */
const jsonSinExtension = () => {
  const reescribir = (req, _res, next) => {
    req.url = req.url.replace(/^\/json\/([\w-]+)(\?.*)?$/, '/json/$1.json$2')
    next()
  }
  return {
    name: 'json-sin-extension',
    configureServer: (servidor) => { servidor.middlewares.use(reescribir) },
    configurePreviewServer: (servidor) => { servidor.middlewares.use(reescribir) },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    jsonSinExtension(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
