import { Shield } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { sanitizationCategory } from '../../data/apiReference'

export default function SanitizationPage() {
  return (
    <ApiCategoryPage
      category={sanitizationCategory}
      icon={Shield}
      color="orange"
      prev={{ to: '/docs/api/validation', label: 'Validation' }}
      next={{ to: '/docs/api/formatting', label: 'Formatting' }}
    />
  )
}
