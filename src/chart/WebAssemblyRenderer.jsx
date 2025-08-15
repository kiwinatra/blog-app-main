import { useWASM } from 'react-wasm-hooks';
import statsRenderer from './wasm/stats_renderer.wasm';

export default function WebAssemblyRenderer({ data }) {
  const { instance, loading } = useWASM(statsRenderer, {
    env: {
      memory: new WebAssembly.Memory({ initial: 256 }),
      table: new WebAssembly.Table({ initial: 0, element: 'anyfunc' })
    }
  });

  useEffect(() => {
    if (!loading && instance) {
      const inputPtr = instance.exports.alloc(data.length * 24);
      // ...
      instance.exports.render_stats(inputPtr, data.length);
    }
  }, [data, instance, loading]);

  return (
    <canvas 
      id="wasm-canvas" 
      ref={canvas => {
        if (canvas && instance) {
          instance.exports.set_canvas(canvas);
        }
      }}
    />
  );
}