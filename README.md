# 📝 Custom Tokenizer in React.js

This project demonstrates a **simple custom tokenizer** built from scratch in JavaScript, with a React.js frontend for easy interaction.

A tokenizer is a tool that splits text into smaller pieces (**tokens**) and maps them to numerical IDs for machine learning models or text processing.  
This version also supports **special tokens**, encoding, decoding, and vocabulary learning from input text.

---

## 🚀 Features
- **Vocabulary Learning** – Learns tokens directly from user-provided training text.
- **Special Tokens**:
  - `<PAD>` – Padding token (ID `0`)
  - `<UNK>` – Unknown token (ID `1`)
  - `<BOS>` – Beginning of sentence (ID `2`)
  - `<EOS>` – End of sentence (ID `3`)
- **Encoding** – Converts text into an array of token IDs.
- **Decoding** – Converts token IDs back into readable text.
- **Interactive UI** – Train vocabulary, encode text, and decode IDs in real-time.

---

## 🛠 How It Works
1. **Train Vocabulary** – Enter a sentence or paragraph and click **"Train Vocab"**.  
   The tokenizer stores each unique word with a unique ID.
2. **Encode Text** – Enter a sentence and click **"Encode"** to convert it into token IDs.
3. **Decode Tokens** – Click **"Decode"** to convert token IDs back to text.

Example:
