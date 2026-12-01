import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'
import Sidebar from '../layout/Sidebar'
import Footer from '../layout/Footer'
import { HighlightedCode } from '../ui/highlight'
import { apiSidebarSections } from '../../data/apiSidebar'
import type { ApiCategory } from '../../data/apiReference'

interface PageLink {
  to: string
  label: string
}

interface ApiCategoryPageProps {
  category: ApiCategory
  icon: LucideIcon
  /** Tailwind color name used for the icon and badges, e.g. "blue" */
  color: string
  prev: PageLink
  next: PageLink
}

// Full class names so Tailwind keeps them in the build.
const colorClasses: Record<string, { iconBg: string; iconText: string; badge: string }> = {
  blue: { iconBg: 'bg-blue-500/10', iconText: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-400' },
  green: { iconBg: 'bg-green-500/10', iconText: 'text-green-400', badge: 'bg-green-500/20 text-green-400' },
  purple: { iconBg: 'bg-purple-500/10', iconText: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-400' },
  orange: { iconBg: 'bg-orange-500/10', iconText: 'text-orange-400', badge: 'bg-orange-500/20 text-orange-400' },
  pink: { iconBg: 'bg-pink-500/10', iconText: 'text-pink-400', badge: 'bg-pink-500/20 text-pink-400' },
  cyan: { iconBg: 'bg-cyan-500/10', iconText: 'text-cyan-400', badge: 'bg-cyan-500/20 text-cyan-400' },
  yellow: { iconBg: 'bg-yellow-500/10', iconText: 'text-yellow-400', badge: 'bg-yellow-500/20 text-yellow-400' },
  red: { iconBg: 'bg-red-500/10', iconText: 'text-red-400', badge: 'bg-red-500/20 text-red-400' },
  indigo: { iconBg: 'bg-indigo-500/10', iconText: 'text-indigo-400', badge: 'bg-indigo-500/20 text-indigo-400' },
  emerald: { iconBg: 'bg-emerald-500/10', iconText: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-400' },
}

export default function ApiCategoryPage({ category, icon: Icon, color, prev, next }: ApiCategoryPageProps) {
  const colors = colorClasses[color]
  const tocLinks = [
    ...category.featured.map((f) => ({ id: f.id, label: f.title })),
    { id: 'all-methods', label: category.tableTitle ?? 'All Methods' },
  ]
  const directNames = category.methods.flatMap((m) => (m.direct ? [m.direct] : [])).slice(0, 2)
  const quickImport = `import { str, S } from '@oxog/strkit';
// Use: ${category.methods[0].example}

// Or direct import:
import { ${directNames.join(', ')} } from '@oxog/strkit';`

  return (
    <div className="flex pt-16">
      <Sidebar sections={apiSidebarSections} tocLinks={tocLinks} />

      <main className="flex-1 lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12 lg:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/docs/api" className="hover:text-white transition">API</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-300">{category.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${colors.iconText}`} />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold">{category.title}</h1>
                <p className="text-gray-400">str.{category.namespace} namespace</p>
              </div>
            </div>
            <p className="text-xl text-gray-400 leading-relaxed">{category.intro}</p>
          </header>

          {/* Quick Import */}
          <div className="mb-12 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
            <p className="text-sm text-gray-400 mb-3">Quick Import:</p>
            <div className="code-block">
              <pre className="p-4 font-mono text-sm overflow-x-auto">
                <HighlightedCode code={quickImport} />
              </pre>
            </div>
          </div>

          {/* Methods */}
          <div className="space-y-12">
            {category.featured.map((f) => (
              <section key={f.id} id={f.id} className="method-card p-6 scroll-mt-24">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h2 className="text-2xl font-bold">{f.title}</h2>
                  <span className={`method-badge ${colors.badge}`}>{f.badge}</span>
                </div>
                <p className="text-gray-400 mb-6">{f.description}</p>
                <div className="code-block">
                  <div className="code-header">
                    <span className="text-gray-400 text-sm font-medium">Example</span>
                  </div>
                  <pre className="p-5 font-mono text-sm overflow-x-auto">
                    <HighlightedCode code={f.code} />
                  </pre>
                </div>
              </section>
            ))}

            {/* All Methods Table */}
            <section id="all-methods" className="scroll-mt-24">
              <h2 className="text-2xl font-bold mb-6">{category.tableTitle ?? 'All Methods'}</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-800">
                <table className="w-full text-left">
                  <thead className="bg-gray-900/80">
                    <tr>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-300">Method</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-300">Description</th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-300">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {category.methods.map((method) => (
                      <tr key={method.name} className="hover:bg-gray-900/50 transition align-top">
                        <td className="px-6 py-4">
                          <code className="text-primary-400">{method.name}</code>
                          <div className="mt-1">
                            <code className="text-xs text-gray-500">{method.signature}</code>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {method.description}
                          <div className="mt-1 text-xs text-gray-500">
                            {method.direct ? (
                              <>Direct import: <code>{method.direct}</code></>
                            ) : (
                              <>Only available as str.{category.namespace}.{method.name}</>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <code className="text-gray-300 text-sm">{method.example}</code>
                          {method.result !== undefined && (
                            <div className="mt-1">
                              <span className="text-gray-500">→ </span>
                              <code className="text-green-400 text-sm">{method.result}</code>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Pagination */}
          <nav className="flex items-center justify-between pt-12 border-t border-gray-800 mt-12">
            <Link
              to={prev.to}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
              {prev.label}
            </Link>
            <Link
              to={next.to}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition"
            >
              {next.label}
              {next.to !== '/docs/api' && <ChevronRight className="w-4 h-4" />}
            </Link>
          </nav>
        </div>

        <Footer />
      </main>
    </div>
  )
}
