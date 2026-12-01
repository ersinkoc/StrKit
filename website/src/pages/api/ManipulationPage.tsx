import { Puzzle } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { manipulationCategory } from '../../data/apiReference'

export default function ManipulationPage() {
  return (
    <ApiCategoryPage
      category={manipulationCategory}
      icon={Puzzle}
      color="green"
      prev={{ to: '/docs/api/case', label: 'Case' }}
      next={{ to: '/docs/api/validation', label: 'Validation' }}
    />
  )
}
