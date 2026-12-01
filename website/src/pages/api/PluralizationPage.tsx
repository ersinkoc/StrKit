import { Languages } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { pluralizationCategory } from '../../data/apiReference'

export default function PluralizationPage() {
  return (
    <ApiCategoryPage
      category={pluralizationCategory}
      icon={Languages}
      color="red"
      prev={{ to: '/docs/api/analysis', label: 'Analysis' }}
      next={{ to: '/docs/api/diff', label: 'Diff' }}
    />
  )
}
