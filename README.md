# Reel Maker

A phone-first web app that turns a pasted script into a 9:16 animated explainer video (Urdu, Pashto or English) in a hand-drawn notebook style.

Open it: https://aurangeediter-a11y.github.io/reel-maker/

1. Paste the script, write your channel name.
2. Pick a voice: the built-in Urdu voice (made on the phone), a voice from an app (paste your own Uplift AI, Gemini, Azure, ElevenLabs or OpenAI key; it stays only in your browser), your own recording, or no voice.
3. Tap **Generate video** and save the MP4.

Credits and licenses:
- `lib/mp4-muxer.js`: [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.1, MIT.
- `lib/ort/`: [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.30.0, MIT.
- `voices/kokoro/`: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) v1.0 ONNX (`onnx-community/Kokoro-82M-v1.0-ONNX`, quantized), Apache-2.0, split into `model.part0-3`. Voice styles exported to JSON. See `voices/NOTICE`.
- `lib/espeak/`: eSpeak NG compiled to WebAssembly (npm `espeak-ng` 1.0.2), GPL-3.0-or-later, see `lib/espeak/LICENSE.txt` and `lib/espeak/NOTICE.txt`.
