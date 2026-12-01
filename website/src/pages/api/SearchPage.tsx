import { Search as SearchIcon } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { searchCategory } from '../../data/apiReference'

export default function SearchPage() {
  return (
    <ApiCategoryPage
      category={searchCategory}
      icon={SearchIcon}
      color="emerald"
      prev={{ to: '/docs/api/diff', label: 'Diff' }}
      next={{ to: '/docs/api', label: 'Back to API Overview' }}
    />
  )
}
