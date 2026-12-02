import AppKit
let size = 1024
let image = NSImage(size: NSSize(width: size, height: size))
image.lockFocus()
NSColor(calibratedRed: 0.10, green: 0.42, blue: 0.29, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 40, y: 40, width: 944, height: 944), xRadius: 220, yRadius: 220).fill()
NSColor.white.setFill()
let bubble = NSBezierPath()
bubble.move(to: NSPoint(x: 278, y: 720)); bubble.line(to: NSPoint(x: 748, y: 720)); bubble.line(to: NSPoint(x: 748, y: 360)); bubble.line(to: NSPoint(x: 485, y: 360)); bubble.line(to: NSPoint(x: 305, y: 220)); bubble.line(to: NSPoint(x: 305, y: 360)); bubble.line(to: NSPoint(x: 278, y: 360)); bubble.close(); bubble.fill()
NSColor(calibratedRed: 0.72, green: 0.90, blue: 0.53, alpha: 1).setFill()
let star = NSBezierPath()
let points: [(Double, Double)] = [(666,788),(703,681),(810,644),(703,607),(666,500),(629,607),(522,644),(629,681)]
for (index, point) in points.enumerated() { if index == 0 { star.move(to: NSPoint(x: point.0, y: point.1)) } else { star.line(to: NSPoint(x: point.0, y: point.1)) } }
star.close(); star.fill()
image.unlockFocus()
let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
