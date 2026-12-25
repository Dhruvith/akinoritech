declare module 'vanta/dist/vanta.net.min' {
  const net: (options: Record<string, unknown>) => { destroy: () => void };
  export default net;
}

declare module 'vanta/dist/vanta.fog.min' {
  const fog: (options: Record<string, unknown>) => { destroy: () => void };
  export default fog;
}
