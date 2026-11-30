import { useState } from 'react'
import WordPracticeTemplate from '../components/practice/WordPracticeTemplate'
import { createUnit2WordPracticeConfig } from '../data/unit2WordPracticeData'

function RepasoUnidad2Page() {
  const [config] = useState(createUnit2WordPracticeConfig)
  return <WordPracticeTemplate {...config} />
}

export default RepasoUnidad2Page
