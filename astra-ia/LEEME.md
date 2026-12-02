# Astra IA — web instalable + APK

## 1) Publicar la web (gratis, ~10 min)
1. Crea una cuenta en github.com y un repositorio nuevo llamado `astra-ia`.
2. Sube TODOS los archivos de esta carpeta (index.html, manifest.webmanifest, sw.js, los iconos, vercel.json y la carpeta api).
3. Crea una cuenta en vercel.com (entra con GitHub) → "Add New… → Project" → elige `astra-ia` → Deploy.
4. En Vercel: Settings → Environment Variables → agrega `ANTHROPIC_API_KEY` con tu clave de console.anthropic.com. Luego Deployments → Redeploy.
5. Vercel te da una dirección como `https://astra-ia.vercel.app`. Ábrela y prueba un mensaje.

## 2) Instalar como app (sin APK)
Android (Chrome): menú ⋮ → "Instalar app". iPhone (Safari): Compartir → "Añadir a pantalla de inicio".

## 3) Crear el APK
1. Entra a https://www.pwabuilder.com y pega tu dirección de Vercel.
2. "Package for stores" → Android → descarga el paquete y sigue sus pasos.
3. Pasa el .apk por WhatsApp o Drive e instálalo (hay que permitir "orígenes desconocidos").

## Importante
- En console.anthropic.com pon un LÍMITE MENSUAL de gasto: cualquiera con la dirección podría usar tu clave.
- Cuentas, planes y pagos siguen siendo de demostración (viven en el navegador de cada persona). Para cobrar hace falta Stripe y un servidor con base de datos.
