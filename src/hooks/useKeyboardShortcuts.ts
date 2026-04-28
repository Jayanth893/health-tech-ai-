import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useKeyboardShortcuts() {
  const navigate = useNavigate();

  useEffect(() => {
    // Only enable on desktop (screens wider than 1024px)
    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (event.target instanceof HTMLInputElement || 
          event.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Navigation shortcuts
      switch (event.key.toLowerCase()) {
        case 'h':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/home');
          }
          break;
        case 's':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/symptom-checker');
          }
          break;
        case 'm':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/medicine');
          }
          break;
        case 'c':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/chatbot');
          }
          break;
        case 'e':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/emergency');
          }
          break;
        case 'p':
          if (!event.ctrlKey && !event.metaKey) {
            navigate('/profile');
          }
          break;
        case 'escape':
          // Close any open modals/panels - could emit a custom event
          window.dispatchEvent(new CustomEvent('closeModals'));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);
}

export function getKeyboardShortcuts() {
  return [
    { key: 'H', description: 'Go to Dashboard', shortcut: 'H' },
    { key: 'S', description: 'Symptom Checker', shortcut: 'S' },
    { key: 'M', description: 'Medicine Reminders', shortcut: 'M' },
    { key: 'C', description: 'AI Chatbot', shortcut: 'C' },
    { key: 'E', description: 'Emergency Support', shortcut: 'E' },
    { key: 'P', description: 'Profile', shortcut: 'P' },
    { key: 'Esc', description: 'Close modals/panels', shortcut: 'Esc' },
  ];
}
