import { FileText } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { analysisCategory } from '../../data/apiReference'

export default function AnalysisPage() {
  return (
    <ApiCategoryPage
      category={analysisCategory}
      icon={FileText}
      color="yellow"
      prev={{ to: '/docs/api/similarity', label: 'Similarity' }}
      next={{ to: '/docs/api/pluralization', label: 'Pluralization' }}
    />
  )
}
