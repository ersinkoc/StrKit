import { BarChart3 } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { similarityCategory } from '../../data/apiReference'

export default function SimilarityPage() {
  return (
    <ApiCategoryPage
      category={similarityCategory}
      icon={BarChart3}
      color="cyan"
      prev={{ to: '/docs/api/formatting', label: 'Formatting' }}
      next={{ to: '/docs/api/analysis', label: 'Analysis' }}
    />
  )
}
