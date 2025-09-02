// Guarded Aether self-permission patch
if (typeof Aether !== 'undefined') {
  Aether.grantSelfUpdate?.();
}
