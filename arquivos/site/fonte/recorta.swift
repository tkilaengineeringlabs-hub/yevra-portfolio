// Recorta a la persona de una foto (el fondo se vuelve transparente) con Vision de macOS, sin servicio de pago.
// Uso (macOS 14 o más reciente): swift fonte/recorta.swift fonte/retrato.png fonte/retrato-recorte.png
// Funciona mejor con fondo liso y oscuro. Después convierte a WebP con alfa (900 px de ancho) en
// public/img/kairo-perfil.webp. En Windows/Linux, usa cualquier removedor de fondo y sigue desde el mismo punto.
import Vision
import CoreImage
import AppKit
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1]), outURL = URL(fileURLWithPath: args[2])
let ci = CIImage(contentsOf: inURL)!
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: ci)
try h.perform([req])
let obs = req.results!.first!
let mask = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: h)
let m = CIImage(cvPixelBuffer: mask)
let out = ci.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: CIImage.empty(), kCIInputMaskImageKey: m])
let ctx = CIContext()
try ctx.writePNGRepresentation(of: out, to: outURL, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok")
