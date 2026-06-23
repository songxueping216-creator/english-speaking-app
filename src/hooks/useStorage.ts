import { useState, useCallback } from 'react'

const STORAGE_KEY = 'english-speaking-app'

interface StorageData {
  completedSentences: string[] // sentence ids
  conversationHistory: Record<string, { date: string; turns: number }>
  shadowingProgress: Record<string, { completed: boolean; score?: number }>
  streak: number
  lastStudyDate: string
  totalMinutes: number
  dailyGoal: number
  speechRate: number
}

function loadData(): StorageData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return {
    completedSentences: [],
    conversationHistory: {},
    shadowingProgress: {},
    streak: 0,
    lastStudyDate: '',
    totalMinutes: 0,
    dailyGoal: 10,
    speechRate: 0.85,
  }
}

function saveData(data: StorageData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useStorage() {
  const [data, setData] = useState<StorageData>(loadData)

  const markSentenceDone = useCallback((sentenceId: string) => {
    setData(prev => {
      if (prev.completedSentences.includes(sentenceId)) return prev
      const next = { ...prev, completedSentences: [...prev.completedSentences, sentenceId] }
      updateStreak(next)
      saveData(next)
      return next
    })
  }, [])

  const recordConversation = useCallback((scenarioId: string, turns: number) => {
    setData(prev => {
      const next = {
        ...prev,
        conversationHistory: {
          ...prev.conversationHistory,
          [scenarioId]: { date: new Date().toISOString().slice(0, 10), turns },
        },
      }
      updateStreak(next)
      saveData(next)
      return next
    })
  }, [])

  const markShadowingDone = useCallback((materialId: string, score?: number) => {
    setData(prev => {
      const next = {
        ...prev,
        shadowingProgress: {
          ...prev.shadowingProgress,
          [materialId]: { completed: true, score },
        },
      }
      updateStreak(next)
      saveData(next)
      return next
    })
  }, [])

  const addStudyMinutes = useCallback((minutes: number) => {
    setData(prev => {
      const next = { ...prev, totalMinutes: prev.totalMinutes + minutes }
      saveData(next)
      return next
    })
  }, [])

  const setDailyGoal = useCallback((goal: number) => {
    setData(prev => {
      const next = { ...prev, dailyGoal: goal }
      saveData(next)
      return next
    })
  }, [])

  const setSpeechRate = useCallback((rate: number) => {
    setData(prev => {
      const next = { ...prev, speechRate: rate }
      saveData(next)
      return next
    })
  }, [])

  return {
    ...data,
    markSentenceDone,
    recordConversation,
    markShadowingDone,
    addStudyMinutes,
    setDailyGoal,
    setSpeechRate,
  }
}

function updateStreak(data: StorageData) {
  const today = new Date().toISOString().slice(0, 10)
  if (data.lastStudyDate === today) return

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  if (data.lastStudyDate === yesterday) {
    data.streak += 1
  } else if (data.lastStudyDate !== today) {
    data.streak = 1
  }
  data.lastStudyDate = today
}