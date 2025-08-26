'use client'
import React from 'react'
import { useParams } from 'next/navigation'
const message = () => {
    const params=useParams()
  return (
      <p>{params.username}</p>
  )
}

export default message