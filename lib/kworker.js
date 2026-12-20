/* Runs the Kokoro voice model in a background thread, so several lines can be spoken at once. */
importScripts('ort/ort.wasm.min.js');
let ses = null;
onmessage = async (e) => {
  const d = e.data;
  try {
    if (d.init) {
      ort.env.wasm.wasmPaths = d.wasmPaths;
      ort.env.wasm.numThreads = 1;
      ses = await ort.InferenceSession.create(new Uint8Array(d.init), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      postMessage({ id: d.id, ok: 1 });
      return;
    }
    const x = BigInt64Array.from(d.ids.map(BigInt));
    const r = await ses.run({
      input_ids: new ort.Tensor('int64', x, [1, x.length]),
      style: new ort.Tensor('float32', d.style, [1, 256]),
      speed: new ort.Tensor('float32', Float32Array.from([d.speed]), [1]),
    });
    const w = new Float32Array(r.waveform.data);
    postMessage({ id: d.id, w }, [w.buffer]);
  } catch (err) {
    postMessage({ id: d.id, err: String((err && err.message) || err) });
  }
};
