import AppKit
// Exportação do recorte para a máscara arredondada do ícone do macOS.
let source = NSImage(contentsOfFile: CommandLine.arguments[1])!
let image = NSImage(size: NSSize(width: 1024, height: 1024))
image.lockFocus()
NSGraphicsContext.current!.imageInterpolation = .high
NSBezierPath(roundedRect: NSRect(x: 32, y: 40, width: 956, height: 944), xRadius: 260, yRadius: 260).addClip()
source.draw(in: NSRect(x: 0, y: 0, width: 1024, height: 1024), from: .zero, operation: .sourceOver, fraction: 1)
image.unlockFocus()
let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[2]))
