// Some restricted Linux runtimes deny the libuv resident-memory syscall used
// only for build telemetry. Preserve the native implementation everywhere it
// works and provide a zero-valued fallback only when that syscall is blocked.
try {
  process.memoryUsage.rss();
} catch {
  const nativeMemoryUsage = process.memoryUsage;
  function safeMemoryUsage() {
    try {
      return nativeMemoryUsage();
    } catch {
      return { rss: 0, heapTotal: 0, heapUsed: 0, external: 0, arrayBuffers: 0 };
    }
  }
  safeMemoryUsage.rss = () => 0;
  process.memoryUsage = safeMemoryUsage;
}
