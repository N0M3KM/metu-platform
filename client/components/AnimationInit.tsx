'use client'
import { useEffect } from 'react'
import { initButtonSweepAnimation, initTextSweepAnimation } from '../animation/textSweeping'
export default function AnimationInit() {
  useEffect(() => {
    initButtonSweepAnimation()
    initTextSweepAnimation()
  }, [])

  return null
}