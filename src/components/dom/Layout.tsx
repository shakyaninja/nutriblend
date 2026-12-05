'use client'

import React from 'react'
import { CursorFollower } from '@/components/common/CursorFollower'

interface LayoutProps {
  children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative w-full min-h-screen overflow-x-clip touch-auto">
      {children}
      <CursorFollower />
    </div>
  )
}

export { Layout }
