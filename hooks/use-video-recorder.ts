import { useState, useRef, useCallback, useEffect } from 'react'

export interface VideoRecorderState {
  isRecording: boolean
  isPaused: boolean
  recordedBlob: Blob | null
  stream: MediaStream | null
  error: string | null
  previewUrl: string | null
}

export function useVideoRecorder() {
  const [state, setState] = useState<VideoRecorderState>({
    isRecording: false,
    isPaused: false,
    recordedBlob: null,
    stream: null,
    error: null,
    previewUrl: null,
  })

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  // Create preview URL when stream is available
  useEffect(() => {
    if (state.stream && !state.previewUrl) {
      const url = URL.createObjectURL(state.stream)
      setState(prev => ({ ...prev, previewUrl: url }))
    }
  }, [state.stream, state.previewUrl])

  // Request camera and microphone permissions
  const requestPermissions = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        },
      })

      setState((prev) => ({
        ...prev,
        stream,
        error: null,
      }))

      return stream
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to access camera/microphone'
      setState((prev) => ({ ...prev, error: errorMessage }))
      throw error
    }
  }, [])

  // Start recording
  const startRecording = useCallback(async () => {
    try {
      let stream = state.stream
      if (!stream) {
        stream = await requestPermissions()
      }

      // Check for supported mime types
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : MediaRecorder.isTypeSupported('video/webm;codecs=vp8')
          ? 'video/webm;codecs=vp8'
          : 'video/webm'

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 2500000,
      })

      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType })
        setState((prev) => ({
          ...prev,
          recordedBlob: blob,
          isRecording: false,
        }))
      }

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event)
        setState((prev) => ({
          ...prev,
          error: 'Recording error occurred',
          isRecording: false,
        }))
      }

      mediaRecorder.start(1000)
      mediaRecorderRef.current = mediaRecorder

      setState((prev) => ({
        ...prev,
        isRecording: true,
        error: null,
      }))
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to start recording'
      setState((prev) => ({ ...prev, error: errorMessage }))
    }
  }, [state.stream, requestPermissions])

  // Stop recording
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
  }, [])

  // Pause recording
  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause()
      setState((prev) => ({ ...prev, isPaused: true }))
    }
  }, [])

  // Resume recording
  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume()
      setState((prev) => ({ ...prev, isPaused: false }))
    }
  }, [])

  // Reset recorder
  const reset = useCallback(() => {
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop())
    }
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl)
    }
    chunksRef.current = []
    mediaRecorderRef.current = null
    setState({
      isRecording: false,
      isPaused: false,
      recordedBlob: null,
      stream: null,
      error: null,
      previewUrl: null,
    })
  }, [state.stream, state.previewUrl])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (state.stream) {
        state.stream.getTracks().forEach((track) => track.stop())
      }
      if (state.previewUrl) {
        URL.revokeObjectURL(state.previewUrl)
      }
    }
  }, [state.stream, state.previewUrl])

  return {
    ...state,
    requestPermissions,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    reset,
  }
}