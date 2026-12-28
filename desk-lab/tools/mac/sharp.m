// A second screen for the lab's Mac, twice as sharp (a Retina one): sharp <width> <height> <file it writes its number and place in>
// It stands as long as this program runs. Only for the lab's pictures: the class is the system's own and not a public one.
#import <AppKit/AppKit.h>
#import <CoreGraphics/CoreGraphics.h>
@interface CGVirtualDisplayMode : NSObject
- (instancetype)initWithWidth:(unsigned)w height:(unsigned)h refreshRate:(double)r;
@end
@interface CGVirtualDisplaySettings : NSObject
@property(retain) NSArray *modes;
@property unsigned hiDPI;
@end
@interface CGVirtualDisplayDescriptor : NSObject
@property(retain) dispatch_queue_t queue;
@property(copy) NSString *name;
@property unsigned maxPixelsWide, maxPixelsHigh, serialNum, productID, vendorID;
@property CGSize sizeInMillimeters;
@end
@interface CGVirtualDisplay : NSObject
- (instancetype)initWithDescriptor:(CGVirtualDisplayDescriptor *)d;
- (BOOL)applySettings:(CGVirtualDisplaySettings *)s;
@property(readonly) unsigned displayID;
@end
int main(int argc, char **argv) {
  @autoreleasepool {
    unsigned w = atoi(argv[1]), h = atoi(argv[2]);
    CGVirtualDisplayDescriptor *d = [[NSClassFromString(@"CGVirtualDisplayDescriptor") alloc] init];
    d.queue = dispatch_get_main_queue();
    d.name = @"sharp"; d.maxPixelsWide = w * 2; d.maxPixelsHigh = h * 2; d.sizeInMillimeters = CGSizeMake(w * 0.2, h * 0.2);
    d.productID = 0x1234; d.vendorID = 0x3456; d.serialNum = 1;
    CGVirtualDisplay *v = [[NSClassFromString(@"CGVirtualDisplay") alloc] initWithDescriptor:d];
    CGVirtualDisplaySettings *s = [[NSClassFromString(@"CGVirtualDisplaySettings") alloc] init];
    s.hiDPI = 1;
    Class M = NSClassFromString(@"CGVirtualDisplayMode");
    s.modes = @[ [[M alloc] initWithWidth:w height:h refreshRate:60], [[M alloc] initWithWidth:w * 2 height:h * 2 refreshRate:60] ];
    BOOL ok = v && [v applySettings:s];
    [NSThread sleepForTimeInterval:2];
    NSMutableString *t = [NSMutableString stringWithFormat:@"ok %d id %u\n", ok, v.displayID];
    CFArrayRef all = CGDisplayCopyAllDisplayModes(v.displayID, (__bridge CFDictionaryRef)@{ (__bridge id)kCGDisplayShowDuplicateLowResolutionModes : @YES });
    for (CFIndex i = 0; all && i < CFArrayGetCount(all); i++) {
      CGDisplayModeRef m = (CGDisplayModeRef)CFArrayGetValueAtIndex(all, i);
      [t appendFormat:@"mode %zux%zu of %zux%zu\n", CGDisplayModeGetWidth(m), CGDisplayModeGetHeight(m), CGDisplayModeGetPixelWidth(m), CGDisplayModeGetPixelHeight(m)];
      if (CGDisplayModeGetWidth(m) == w && CGDisplayModeGetHeight(m) == h && CGDisplayModeGetPixelWidth(m) == w * 2) CGDisplaySetDisplayMode(v.displayID, m, NULL);
    }
    [NSThread sleepForTimeInterval:1.5];
    CGRect r = CGDisplayBounds(v.displayID);
    CGDisplayModeRef now = CGDisplayCopyDisplayMode(v.displayID);
    [t appendFormat:@"now %zux%zu of %zux%zu at %.0f %.0f\n", CGDisplayModeGetWidth(now), CGDisplayModeGetHeight(now), CGDisplayModeGetPixelWidth(now), CGDisplayModeGetPixelHeight(now), r.origin.x, r.origin.y];
    [t writeToFile:[NSString stringWithUTF8String:argv[3]] atomically:YES encoding:NSUTF8StringEncoding error:nil];
    printf("%s", t.UTF8String); fflush(stdout);
    [[NSRunLoop mainRunLoop] run];
    (void)v;
  }
  return 0;
}
