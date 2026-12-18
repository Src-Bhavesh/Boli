#import <AppKit/AppKit.h>
#import <CoreImage/CoreImage.h>
int main(int argc, char **argv) {
 @autoreleasepool {
  if(argc!=3)return 1;
  CIFilter *qr=[CIFilter filterWithName:@"CIQRCodeGenerator"];
  [qr setValue:[@(argv[1]) dataUsingEncoding:NSUTF8StringEncoding] forKey:@"inputMessage"];
  CIImage *image=[qr.outputImage imageByApplyingTransform:CGAffineTransformMakeScale(10,10)];
  CGRect rect=CGRectInset(image.extent,-40,-40);
  CIImage *bg=[[CIImage imageWithColor:CIColor.whiteColor] imageByCroppingToRect:rect];
  CGImageRef bitmap=[[CIContext context] createCGImage:[image imageByCompositingOverImage:bg] fromRect:rect];
  NSBitmapImageRep *rep=[[NSBitmapImageRep alloc] initWithCGImage:bitmap];
  NSData *png=[rep representationUsingType:NSBitmapImageFileTypePNG properties:@{}];
  return [png writeToFile:@(argv[2]) atomically:YES]?0:1;
 }
}
