import { useState, useRef, useEffect } from 'react';

// Map both full names and short language codes to BCP-47 speech recognition codes
const LANGUAGE_MAP = {
  English: 'en-IN',
  en: 'en-IN',
  Telugu: 'te-IN',
  te: 'te-IN',
  Hindi: 'hi-IN',
  hi: 'hi-IN',
  Tamil: 'ta-IN',
  ta: 'ta-IN',
  Kannada: 'kn-IN',
  kn: 'kn-IN',
  Marathi: 'mr-IN',
  mr: 'mr-IN',
  Urdu: 'ur-IN',
  ur: 'ur-IN',
  Bengali: 'bn-IN',
  bn: 'bn-IN',
};

export default function MultilingualVoiceDescription({
  value = '',
  onChange,
  selectedLanguage = 'English',
  placeholder = 'Type or tap the mic to describe in your chosen language...',
  rows = 4,
}) {
  const [isListening, setIsListening] = useState(false);
  const [livePreview, setLivePreview] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const recognitionRef = useRef(null);
  const valueRef = useRef(value);

  // Keep valueRef synced with the latest text so continuous speech appends properly
  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
    setLivePreview('');
  };

  // Stop listening automatically if the user switches languages mid-recording
  useEffect(() => {
    if (isListening) {
      stopListening();
    }
  }, [selectedLanguage]);

  // Clean up microphone access when component unmounts (e.g., on form submit or route change)
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleRecording = () => {
    setErrorMsg('');
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMsg('Voice input is supported in Google Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      stopListening();
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGE_MAP[selectedLanguage] || 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
      setLivePreview('');
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptChunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptChunk;
        } else {
          interimTranscript += transcriptChunk;
        }
      }

      setLivePreview(interimTranscript);

      if (finalTranscript) {
        const cleaned = finalTranscript.trim();
        const currentText = valueRef.current || '';
        const updatedText = currentText
          ? `${currentText.trim()} ${cleaned}`
          : cleaned;

        valueRef.current = updatedText;
        onChange(updatedText);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
        setErrorMsg('Microphone permission denied. Please allow mic access in browser.');
      } else if (event.error === 'no-speech') {
        setErrorMsg('No speech detected. Tap the mic and try speaking again.');
      } else if (event.error !== 'aborted') {
        setErrorMsg(`Voice error: ${event.error}`);
      }
      setIsListening(false);
      setLivePreview('');
    };

    recognition.onend = () => {
      setIsListening(false);
      setLivePreview('');
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch (err) {
      setErrorMsg('Could not start microphone. Please try again.');
      setIsListening(false);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <textarea
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '12px 48px 12px 12px',
            borderRadius: '8px',
            border: isListening ? '2px solid #ef4444' : '1px solid #d1d5db',
            fontSize: '15px',
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />

        {/* Floating Mic Button */}
        <button
          type="button"
          onClick={toggleRecording}
          title={
            isListening
              ? 'Stop recording'
              : `Speak in ${selectedLanguage}`
          }
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            backgroundColor: isListening ? '#ef4444' : '#4f46e5',
            color: '#ffffff',
            border: 'none',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}
        >
          {isListening ? '⏹' : '🎤'}
        </button>
      </div>

      {/* Status & Live Speech Feedback */}
      <div style={{ marginTop: '6px', fontSize: '13px', minHeight: '20px' }}>
        {isListening && (
          <span style={{ color: '#ef4444', fontWeight: 500 }}>
            ● Listening in {selectedLanguage}...{' '}
            {livePreview && <em style={{ color: '#4b5563' }}>"{livePreview}"</em>}
          </span>
        )}
        {!isListening && !errorMsg && (
          <span style={{ color: '#6b7280' }}>
            Voice language set to: <strong>{selectedLanguage}</strong>
          </span>
        )}
        {errorMsg && <span style={{ color: '#dc2626' }}>{errorMsg}</span>}
      </div>
    </div>
  );
}
