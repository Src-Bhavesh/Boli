# Speech sources and credits

The additional 960 topic clips use the same Hindi F1 and Tamil and Bengali Indic Tiny TTS presets. Each topic has eight vocabulary items, a question and a reply. All are synthetic.

The 504 conversation clips use the same Hindi F1, Tamil and Bengali voices documented below. Both roles in a language use one synthetic voice. Each group contains six dialogue lines and one separate listening message.

Guided speech is synthetic. English prompts and meanings, Hindi phrases and the Hindi question drill use the F1 preset of [Supertone Supertonic 3](https://huggingface.co/Supertone/supertonic-3). Its model is licensed under OpenRAIL. The weights are not distributed here.

Tamil, Bengali and Hindi script examples use Sulabh Katiyar’s [Tamil](https://huggingface.co/sulabhkatiyar/indic-tiny-tts-tamil), [Bengali](https://huggingface.co/sulabhkatiyar/indic-tiny-tts-bengali) and [Hindi](https://huggingface.co/sulabhkatiyar/indic-tiny-tts-hindi) Indic Tiny TTS models. The acoustic models are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Vocos vocoder is distributed upstream under MIT. The underlying [AI4Bharat Rasa dataset](https://huggingface.co/datasets/ai4bharat/Rasa) is CC BY 4.0. Credit Praveen Srinivasa Varadhan, Ashwin Sankar, Giri Raju and Mitesh M. Khapra, *Rasa: Building Expressive Speech Synthesis Systems for Indian Languages in Low-resource Settings*, INTERSPEECH 2024. Generated examples were trimmed, level adjusted and encoded as MP3s. The app includes neither model weights nor training recordings.

## Rebuilding the audio

Run `node src/catalog.cjs > catalog.json` from Boli after editing the aligned course and guide. It regenerates clips.js. For Indic Tiny TTS, put the model folders hindi, tamil and bengali alongside catalog.json, with each model’s config.json and onnx directory. Use Python 3.12 with the upstream indic_tiny_tts package on PYTHONPATH, NumPy, ONNX Runtime and ffmpeg. Run `python src/render.py`. Then run `python src/letters.py` for the word-based Script lab. Both write to the voice folder.

For English prompts and Hindi run `python src/voice.py` with supertonic 1.3.1, soundfile, NumPy, Node and ffmpeg installed. Use a fresh generated-audio folder. Review both sets before copying approved files to audio, giving the F1 clips priority. Regeneration can produce different readings. Audit with native speakers. Restart the launcher and change the cache version in sw.js after changing clips.
