import MultilingualVoiceDescription from '../components/MultilingualVoiceDescription';
<MultilingualVoiceDescription
  value={description}
  onChange={setDescription}
  selectedLanguage={language || JSON.parse(localStorage.getItem('user') || '{}')?.language || 'Telugu'}
  placeholder="Tap the mic to speak your product description..."
/>


