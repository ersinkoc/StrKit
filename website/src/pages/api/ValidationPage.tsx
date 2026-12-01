import { CheckCircle } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { validationCategory } from '../../data/apiReference'

export default function ValidationPage() {
  return (
    <ApiCategoryPage
      category={validationCategory}
      icon={CheckCircle}
      color="purple"
      prev={{ to: '/docs/api/manipulation', label: 'Manipulation' }}
      next={{ to: '/docs/api/sanitization', label: 'Sanitization' }}
    />
  )
}
