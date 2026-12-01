import { highlightLine } from '../ui/highlight'

const apiStyles = [
  {
    name: 'Namespace API',
    color: 'bg-primary-500',
    textColor: 'text-primary-400',
    hoverColor: 'hover:border-primary-500/50',
    badge: 'str.category.method()',
    code: `import { str } from '@oxog/strkit';

str.case.camel('hello world');          // 'helloWorld'
str.validate.email('a@b.com');          // true
str.manipulation.truncate('hello world', 8); // 'hello...'`,
  },
  {
    name: 'Chainable API',
    color: 'bg-green-500',
    textColor: 'text-green-400',
    hoverColor: 'hover:border-green-500/50',
    badge: 'S(input).method().value',
    code: `import { S } from '@oxog/strkit';

S('  hello world  ')
  .trim().camelCase()
  .truncate(8).value; // 'hello...'`,
  },
  {
    name: 'Direct Import',
    color: 'bg-yellow-500',
    textColor: 'text-yellow-400',
    hoverColor: 'hover:border-yellow-500/50',
    badge: 'import { method }',
    code: `import { camelCase, isEmail } from '@oxog/strkit';

camelCase('hello world');      // 'helloWorld'
isEmail('user@example.com');   // true`,
  },
  {
    name: 'Prototype Extension',
    color: 'bg-purple-500',
    textColor: 'text-purple-400',
    hoverColor: 'hover:border-purple-500/50',
    badge: 'opt-in',
    code: `import '@oxog/strkit/extend';

'hello world'.camelCase();  // 'helloWorld'
'test@test.com'.isEmail();  // true`,
  },
]

export default function APIStylesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">4 API Styles</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Choose the style that fits your codebase. The namespace and direct imports cover every function; the chain and the opt-in prototype extension cover most of them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {apiStyles.map((style) => (
            <div
              key={style.name}
              className={`code-block rounded-2xl overflow-hidden ${style.hoverColor} transition-all duration-300 glow-hover`}
            >
              <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between bg-gray-900/50">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${style.color}`} />
                  <span className={`font-semibold ${style.textColor}`}>{style.name}</span>
                </div>
                <span className="text-xs text-gray-500 font-mono bg-gray-800/50 px-2 py-1 rounded">
                  {style.badge}
                </span>
              </div>
              <pre className="p-5 font-mono text-sm">
                <code>
                  {style.code.split('\n').map((line, i) => (
                    <span key={i}>
                      {highlightLine(line)}
                      {i < style.code.split('\n').length - 1 && '\n'}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
