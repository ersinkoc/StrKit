import { Layout } from 'lucide-react'
import ApiCategoryPage from '../../components/api/ApiCategoryPage'
import { formattingCategory } from '../../data/apiReference'

export default function FormattingPage() {
  return (
    <ApiCategoryPage
      category={formattingCategory}
      icon={Layout}
      color="pink"
      prev={{ to: '/docs/api/sanitization', label: 'Sanitization' }}
      next={{ to: '/docs/api/similarity', label: 'Similarity' }}
    />
  )
}
