import { useState, useRef, useCallback, useEffect } from 'react'

declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition
    webkitSpeechRecognition: typeof SpeechRecognition
  }
}

export interface SpeechRecognitionState {
  isListening: boolean
  transcript: string
  interimTranscript: string
  error: string | null
  isSupported: boolean
}

export function useSpeechRecognition() {
  const [state, setState] = useState<SpeechRecognitionState>({
    isListening: false,
    transcript: '',
    interimTranscript: '',
    error: null,
    isSupported: typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window),
  })

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const restartTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognitionAPI) {
      setState((prev) => ({ ...prev, isSupported: false }))
      return
    }

    const recognition = new SpeechRecognitionAPI()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setState((prev) => ({ ...prev, isListening: true, error: null }))
    }

    recognition.onresult = (event) => {
      let interimTranscript = ''
      let finalTranscript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' '
        } else {
          interimTranscript += transcript
        }
      }

      setState((prev) => ({
        ...prev,
        transcript: prev.transcript + finalTranscript,
        interimTranscript,
      }))
    }

    recognition.onerror = (event) => {
      // Silently ignore non-fatal errors
      if (event.error === 'no-speech' || event.error === 'aborted') {
        return
      }

      console.error('Speech recognition error:', event.error)
      
      let errorMessage = 'Speech recognition error'
      switch (event.error) {
        case 'audio-capture':
          errorMessage = 'No microphone detected'
          break
        case 'not-allowed':
          errorMessage = 'Microphone permission denied'
          break
        case 'network':
          errorMessage = 'Network error occurred'
          break
      }

      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isListening: false,
      }))
    }

    recognition.onend = () => {
      setState((prev) => ({ ...prev, isListening: false }))
      
      if (recognitionRef.current && state.isListening) {
        restartTimeoutRef.current = setTimeout(() => {
          try {
            recognitionRef.current?.start()
          } catch (error) {
            // Silently fail - recognition might already be starting
          }
        }, 100)
      }
    }

    recognitionRef.current = recognition

    return () => {
      if (restartTimeoutRef.current) {
        clearTimeout(restartTimeoutRef.current)
      }
      recognition.stop()
    }
  }, [])

  const startListening = useCallback(() => {
    if (!state.isSupported) {
      setState((prev) => ({
        ...prev,
        error: 'Speech recognition is not supported in this browser',
      }))
      return
    }

    try {
      if (recognitionRef.current && !state.isListening) {
        recognitionRef.current.start()
      }
    } catch (error) {
      // Silently ignore if already started
    }
  }, [state.isSupported, state.isListening])

  const stopListening = useCallback(() => {
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current)
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
  }, [])

  const resetTranscript = useCallback(() => {
    setState((prev) => ({
      ...prev,
      transcript: '',
      interimTranscript: '',
    }))
  }, [])

  const getFullTranscript = useCallback(() => {
    return state.transcript + state.interimTranscript
  }, [state.transcript, state.interimTranscript])

  return {
    ...state,
    startListening,
    stopListening,
    resetTranscript,
    getFullTranscript,
  }
}