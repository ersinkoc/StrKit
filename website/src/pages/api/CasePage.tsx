import { MessageSquare } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { caseCategory } from '../../data/apiReference'

export default function CasePage() {
  return (
    <ApiCategoryPage
      category={caseCategory}
      icon={MessageSquare}
      color="blue"
      prev={{ to: '/docs/api', label: 'API Overview' }}
      next={{ to: '/docs/api/manipulation', label: 'Manipulation' }}
    />
  )
}
