import React, { useState } from "react";

class SimpleTokenizer {
  constructor() {
    this.vocab = {};
    this.inverseVocab = {};
    this.specialTokens = { "<PAD>": 0, "<UNK>": 1, "<BOS>": 2, "<EOS>": 3 };
    this.nextId = Object.keys(this.specialTokens).length;

    for (let [token, id] of Object.entries(this.specialTokens)) {
      this.vocab[token] = id;
      this.inverseVocab[id] = token;
    }
  }

  train(text) {
    const words = text.split(/\s+/);
    for (let word of words) {
      if (!this.vocab[word]) {
        this.vocab[word] = this.nextId;
        this.inverseVocab[this.nextId] = word;
        this.nextId++;
      }
    }
  }

  encode(text) {
    const words = text.split(/\s+/);
    return [
      this.specialTokens["<BOS>"],
      ...words.map(w => this.vocab[w] ?? this.specialTokens["<UNK>"]),
      this.specialTokens["<EOS>"]
    ];
  }

  decode(tokenIds) {
    return tokenIds
      .filter(id => ![0, 2, 3].includes(id))
      .map(id => this.inverseVocab[id] || "<UNK>")
      .join(" ");
  }
}

export default function App() {
  const [trainerText, setTrainerText] = useState("");
  const [inputText, setInputText] = useState("");
  const [encoded, setEncoded] = useState([]);
  const [decoded, setDecoded] = useState("");
  const [tokenizer] = useState(new SimpleTokenizer());

  const handleTrain = () => {
    tokenizer.train(trainerText);
    alert("Vocabulary learned!");
  };

  const handleEncode = () => {
    const result = tokenizer.encode(inputText);
    setEncoded(result);
  };

  const handleDecode = () => {
    const result = tokenizer.decode(encoded);
    setDecoded(result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Custom Tokenizer</h1>
      <textarea
        placeholder="Training text..."
        value={trainerText}
        onChange={(e) => setTrainerText(e.target.value)}
        rows="3"
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={handleTrain}>Train Vocab</button>

      <h3>Encode Text</h3>
      <input
        type="text"
        placeholder="Text to encode"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={handleEncode}>Encode</button>

      <h3>Encoded IDs:</h3>
      <div>{JSON.stringify(encoded)}</div>

      <h3>Decode:</h3>
      <button onClick={handleDecode}>Decode</button>
      <div>{decoded}</div>
    </div>
  );
}
