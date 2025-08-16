import { Home } from 'lucide-react'
import React from 'react'
import HomePage from './home'
import Header from '@/components/layouts/header.layout'
import Footer from '@/components/layouts/footer.layout'

const App = () => {
  return (
    <div>
      <Header />
      <HomePage />
      <Footer />
    </div>
  )
}

export default App
