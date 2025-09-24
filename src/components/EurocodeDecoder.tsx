import React, { useState } from 'react';
import { Search, FileText, AlertCircle, Copy, Check } from 'lucide-react';
import { decodeEurocode, formatDecodedResult } from '../utils/eurocodeDecoder';

export function EurocodeDecoder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleDecode = () => {
    try {
      setError('');
      const decoded = decodeEurocode(input.toUpperCase());
      const formatted = formatDecodedResult(decoded);
      setResult(formatted || 'Nem található dekódolható elem');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Hiba történt a dekódolás során');
      setResult('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (error) setError('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const examples = [
    { code: '6552AGSVZ', description: 'első, zöld, szolár, alvázszám ablak, kerettel' },
    { code: '6552AGSVZ-2', description: 'első, zöld, szolár, alvázszám ablak, kerettel, AGC' },
    { code: '6552AGSVZ-3', description: 'első, zöld, szolár, alvázszám ablak, kerettel, Glavista' },
    { code: '1234AGA', description: 'első, zöld, akusztikus' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <FileText className="w-10 h-10 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-800">
            Eurocode - szoveg
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Autóüveg azonosító kódok felismerése és szöveggé konvertálása
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div className="space-y-3">
          <label htmlFor="eurocode" className="block text-lg font-medium text-gray-700">
            Eurocode megadása:
          </label>
          <div className="flex space-x-3">
            <input
              id="eurocode"
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Pl.: 6552AGSVZ"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-mono"
            />
            <button
              onClick={handleDecode}
              disabled={!input.trim()}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              <Search className="w-5 h-5" />
              <span>Dekódol</span>
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && !error && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-medium text-green-800">Dekódolt eredmény:</h3>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-2 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Másolva!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Másolás</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xl text-green-900 font-medium">{result}</p>
          </div>
        )}
      </div>

      {/* Examples Section */}
      <div className="bg-gray-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Példák:</h2>
        <div className="space-y-4">
          {examples.map((example, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setInput(example.code)}
            >
              <div className="flex items-center justify-between">
                <code className="text-lg font-mono text-blue-600 font-bold">
                  {example.code}
                </code>
                <span className="text-gray-500">→</span>
                <span className="text-gray-700">{example.description}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Kattintson bármelyik példára a beviteli mezőbe való beillesztéshez
        </p>
      </div>

      {/* Information Section */}
      <div className="bg-blue-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-blue-800 mb-4">Hogyan működik?</h2>
        <div className="grid md:grid-cols-2 gap-6 text-blue-700">
          <div>
            <h3 className="font-semibold mb-2">Eurocode szerkezete:</h3>
            <ul className="space-y-1 text-sm">
              <li>• Első 4 szám: gyártó azonosító (figyelmen kívül hagyva)</li>
              <li>• 5. pozíció: üveg típus</li>
              <li>• 6-7. pozíció: üveg árnyalat/összetétel</li>
              <li>• 8+ pozíció: jellemzők</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Támogatott jellemzők:</h3>
            <ul className="space-y-1 text-sm">
              <li>• Különböző üveg árnyalatok</li>
              <li>• Antenna és kamera kihagyások</li>
              <li>• Fűthetőség és szenzorok</li>
              <li>• Keret és napvédősáv opciók</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}