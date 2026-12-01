import { GitCompare } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { diffCategory } from '../../data/apiReference'

export default function DiffPage() {
  return (
    <ApiCategoryPage
      category={diffCategory}
      icon={GitCompare}
      color="indigo"
      prev={{ to: '/docs/api/pluralization', label: 'Pluralization' }}
      next={{ to: '/docs/api/search', label: 'Search' }}
    />
  )
}
