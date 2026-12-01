import Sidebar from '../components/layout/Sidebar'
import { highlightLine } from '../components/ui/highlight'
import Footer from '../components/layout/Footer'

const sidebarSections = [
  {
    title: 'Getting Started',
    links: [
      { to: '/docs', label: 'Introduction' },
      { to: '/docs/examples', label: 'Examples' },
      { to: '/docs/playground', label: 'Playground' },
    ],
  },
]

const examples = [
  {
    title: 'Form Validation',
    description: 'Validate user input with built-in validators',
    code: `import { str } from '@oxog/strkit';

// Validate email
str.validate.email('user@example.com'); // true

// Validate URL (http/https only)
str.validate.url('https://strkit.oxog.dev'); // true

// Validate UUID
str.validate.uuid('550e8400-e29b-41d4-a716-446655440000'); // true

// Validate credit card (Luhn check)
str.validate.creditCard('4111111111111111'); // true`,
  },
  {
    title: 'Text Processing',
    description: 'Transform and manipulate text content',
    code: `import { S } from '@oxog/strkit';

// Clean and format user input
const result = S('  Hello World  ')
  .trim()
  .lower()
  .replace(/world/g, 'StrKit')
  .capitalize()
  .value;
// 'Hello StrKit'

// Truncate long text
S('This is a very long text...').truncate(20).value;
// 'This is a very lo...'`,
  },
  {
    title: 'Case Conversion',
    description: 'Convert between different naming conventions',
    code: `import { str } from '@oxog/strkit';

const input = 'hello world example';

str.case.camel(input);    // 'helloWorldExample'
str.case.pascal(input);   // 'HelloWorldExample'
str.case.kebab(input);    // 'hello-world-example'
str.case.snake(input);    // 'hello_world_example'
str.case.constant(input); // 'HELLO_WORLD_EXAMPLE'
str.case.title(input);    // 'Hello World Example'`,
  },
  {
    title: 'String Similarity',
    description: 'Compare strings and find the closest matches',
    code: `import { str } from '@oxog/strkit';

// Levenshtein distance
str.similarity.levenshtein('kitten', 'sitting'); // 3

// Dice coefficient
str.similarity.dice('night', 'nacht'); // 0.25

// Jaro-Winkler similarity
str.similarity.jaroWinkler('MARTHA', 'MARHTA'); // ≈ 0.961

// Closest candidates above a threshold
str.similarity
  .findSimilar('helo', ['hello', 'world', 'help'], { threshold: 0.5 })
  .map((m) => m.match);
// ['hello', 'help']`,
  },
  {
    title: 'Text Formatting',
    description: 'Templates, masks, and number formatting',
    code: `import { str } from '@oxog/strkit';

// Template formatting
str.format.template('Hello, {{name}}!', { name: 'World' });
// 'Hello, World!'

// Input masks
str.format.mask('5551234567', '(###) ###-####');
// '(555) 123-4567'

// Number and currency formatting
str.format.number(1234567.89);
// '1,234,567.89'
str.format.currency(1234.56, { locale: 'en-US', currency: 'EUR' });
// '€1,234.56'`,
  },
  {
    title: 'Diff & Patch',
    description: 'Compare text and create patches',
    code: `import { str } from '@oxog/strkit';

const oldText = 'Hello World';
const newText = 'Hello StrKit';

// Word diff
str.diff.diffWords(oldText, newText);
// [
//   { type: 'equal', value: 'Hello ' },
//   { type: 'remove', value: 'World' },
//   { type: 'add', value: 'StrKit' }
// ]

// Create a unified patch and apply it
const patch = str.diff.createPatch('greeting.txt', oldText, newText);
str.diff.applyPatch(oldText, patch); // 'Hello StrKit'`,
  },
  {
    title: 'Sanitization',
    description: 'Clean and escape user input',
    code: `import { str } from '@oxog/strkit';

// Remove HTML tags (and script/style content)
str.sanitize.stripHtml('<script>alert("xss")</script>Hello');
// 'Hello'

// Escape HTML entities
str.sanitize.escapeHtml('<div>Hello</div>');
// '&lt;div&gt;Hello&lt;&#x2F;div&gt;'

// Collapse whitespace
str.sanitize.clean('Hello   World');
// 'Hello World'

// Create URL slug
str.sanitize.slugify('Hello World! @#$');
// 'hello-world'`,
  },
  {
    title: 'i18n Support',
    description: 'Locale-aware case conversion',
    code: `import { str, setLocale } from '@oxog/strkit';

// Turkish locale (special i/I handling)
str.case.upper('istanbul', { locale: 'tr' });
// 'İSTANBUL'

str.case.lower('ISTANBUL', { locale: 'tr' });
// 'ıstanbul'

// German locale
str.case.upper('straße', { locale: 'de' });
// 'STRASSE'

// Set the global locale
setLocale('tr');
str.case.upper('istanbul');
// 'İSTANBUL'`,
  },
]

export default function Examples() {
  return (
    <div className="flex pt-16">
      <Sidebar sections={sidebarSections} />

      <main className="flex-1 lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12 lg:py-16">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Examples</h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Real-world usage patterns and recipes for common string manipulation tasks.
            </p>
          </header>

          {/* Examples */}
          <div className="space-y-12">
            {examples.map((example, index) => (
              <section key={index} className="method-card p-6">
                <h2 className="text-2xl font-bold mb-2">{example.title}</h2>
                <p className="text-gray-400 mb-6">{example.description}</p>
                <div className="code-block">
                  <div className="code-header">
                    <span className="text-gray-400 text-sm font-medium">Example</span>
                  </div>
                  <pre className="p-5 font-mono text-sm leading-relaxed overflow-x-auto">
                    <code>
                      {example.code.split('\n').map((line, i) => (
                        <span key={i}>
                          {highlightLine(line)}
                          {i < example.code.split('\n').length - 1 && '\n'}
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>
              </section>
            ))}
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
