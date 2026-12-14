import { randomSequence } from './geometry.js'

function brush(context) {
  context.lineJoin = context.lineCap = 'round'
  function shape(pathData, fill) {
    context.fillStyle = fill
    context.fill(new Path2D(pathData))
  }
  function dot(positionX, positionY, radius, color) {
    context.fillStyle = color
    context.beginPath()
    context.arc(positionX, positionY, radius, 0, Math.PI * 2)
    context.fill()
  }
  return { shape, dot }
}

function mirror(context, draw) {
  context.save()
  draw()
  context.translate(512, 0)
  context.scale(-1, 1)
  draw()
  context.restore()
}

export function paintEyes(context, blink) {
  const { shape, dot } = brush(context)
  mirror(context, () => {
    context.save()
    context.translate(0, 240)
    context.scale(1, 1 - 0.98 * blink)
    context.translate(0, -240)
    const eye = 'M297 243 Q329 211 385 231 Q354 259 297 243'
    context.save()
    context.clip(new Path2D(eye))
    shape(eye, '#fff0cf')
    shape('M293 246 Q328 226 389 237 L394 210 H294Z', '#c9a487')
    dot(339, 234, 18, '#2c1920')
    dot(339, 235, 14, '#975222')
    dot(339, 233, 10, '#211624')
    dot(334, 229, 4, '#fff7da')
    dot(346, 243, 2, '#ffcb74')
    context.restore()
    shape('M294 245 Q319 209 389 228 L380 234 Q333 217 294 245', '#21141b')
    shape('M309 247 Q348 255 384 231 Q361 259 309 247', '#783722')
    context.restore()
    if (blink > 0.5) shape('M296 240Q350 246 388 230 Q355 253 296 240', '#2b1d22')
  })
}

export function paintFace(context) {
  const nextRandom = randomSequence(1986)
  const { shape, dot } = brush(context)
  context.fillStyle = '#be734c'
  context.fillRect(0, 0, 512, 512)
  shape('M69 188 Q103 59 256 49 Q424 59 443 188 L397 310 Q256 409 115 310Z', '#da925d')
  shape('M138 148 Q208 131 273 140 Q328 132 371 141 Q320 136 276 144 Q213 136 138 148', '#b26943')
  shape('M183 121 Q228 112 309 119 Q236 117 183 121', '#edac73')
  mirror(context, () => {
    shape('M410 149 Q477 221 431 312 L374 351 Q317 332 299 300 L374 307 L410 267Z', '#bd6e47')
    shape('M300 268 Q348 263 397 252 L379 278 Q345 286 300 268', '#e9a86e')
    shape('M277 214 Q329 170 410 215 L384 236 Q343 231 297 248 L276 253Z', '#ab5936')
    shape('M279 207 Q339 170 407 199 L420 213 Q381 192 345 204 L292 216Z', '#2e1d22')
    shape('M278 209 Q313 175 376 186 Q340 182 298 206Z', '#58372d')
    shape('M293 234 Q326 203 381 219 Q326 211 293 234', '#663023')
    shape('M318 256 Q360 261 386 242 Q365 265 318 256', '#ae5e3a')
    shape('M382 242 L413 232 L395 241 L415 249Z', '#af6441')
    shape('M303 320 Q327 330 341 358 Q328 338 303 320', '#a75532')
    shape('M271 196 Q287 174 294 171 L277 196Z', '#b26441')
  })
  shape(
    'M242 227 Q230 292 211 308 Q194 323 230 328 L255 338 L298 324 Q312 320 297 306 L267 235 L279 303 Q255 321 232 304Z',
    '#b3623c',
  )
  shape('M249 232 L261 249 L274 303 L253 315 L237 303Z', '#e7a069')
  shape('M241 295 Q253 302 266 298 L255 306 L241 302Z', '#f6bc81')
  shape('M212 321 Q221 310 240 325 Q225 321 212 321 M272 325 Q290 310 300 321 Q286 321 272 325', '#623025')
  for (let index = 0; index < 630; index++) {
    dot(
      nextRandom() * 512,
      93 + nextRandom() * 248,
      nextRandom() * 1.25,
      nextRandom() < 0.52 ? '#4a1f171e' : '#ffce8d2a',
    )
  }
  shape(
    'M0 193 L40 200 Q48 311 163 346 L210 341 L256 356 L302 341 L349 346 Q464 311 472 200 L512 193 V512 H0Z',
    '#3c2929',
  )
  shape('M0 290 Q124 371 167 378 L225 446 L292 446 L351 375 Q452 342 512 290 V512 H0Z', '#281e24')
  for (let index = 0; index < 850; index++) {
    const positionX = nextRandom() * 512,
      distance = Math.abs(positionX - 256)
    const positionY = nextRandom() * 200 + 357 - (distance / 228) ** 3 * 72
    if (positionY > 502) continue
    const gray = nextRandom() < (distance > 161 ? 0.17 : 0.05)
    const offsetX = (256 - positionX) * (0.01 + nextRandom() * 0.022)
    shape(
      'M' + positionX + ' ' + positionY + 'l' + offsetX + ' ' + (6 + nextRandom() * 21) + ' -1 -9Z',
      gray ? (nextRandom() > 0.5 ? '#b4a492' : '#746567') : nextRandom() > 0.4 ? '#523534' : '#18161d',
    )
  }
  shape('M183 384 Q250 358 329 383 Q263 441 183 384', '#813e30')
  shape('M182 381 Q257 394 330 381 Q267 405 182 381', '#25181e')
  shape('M211 392 Q253 400 302 392 Q271 413 225 403Z', '#c17652')
  mirror(context, () => {
    shape('M255 346 Q289 325 325 352 L357 393 L324 376 L339 401 Q288 372 255 377Z', '#322022')
    for (let index = 0; index < 37; index++) {
      const positionX = 256 + nextRandom() * 63,
        positionY = 347 + nextRandom() * 18 + (positionX - 260) * 0.12
      shape(
        'M' + positionX + ' ' + positionY + 'q22 4 35 ' + (11 + nextRandom() * 16) + 'l-11 -9Z',
        index % 11 === 0 ? '#976f56' : index % 3 ? '#57392f' : '#20151d',
      )
    }
  })
}
