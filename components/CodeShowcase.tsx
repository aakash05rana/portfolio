import React from 'react';
import { motion } from 'framer-motion';

/**
 * Three short code snippets shown in macOS-style terminal windows.
 * Each is captioned with what it demonstrates. No real syntax highlighter —
 * we lightly color comments + strings via spans inside the rendered output.
 */

interface Snippet {
  filename: string;
  language: string;
  caption: string;
  /** Lines of code. Each line is an array of tokens with optional class. */
  lines: Token[][];
}

type Token =
  | string
  | { t: 'kw' | 'str' | 'cmt' | 'fn' | 'num' | 'dec' | 'tag' | 'attr'; v: string };

const TOKEN_CLASS: Record<Exclude<Token, string>['t'], string> = {
  kw:   'text-fuchsia-400',
  str:  'text-emerald-300',
  cmt:  'text-gray-500 italic',
  fn:   'text-sky-300',
  num:  'text-amber-300',
  dec:  'text-orange-300',
  tag:  'text-rose-300',
  attr: 'text-sky-300',
};

const SNIPPETS: Snippet[] = [
  {
    filename: 'workflows.py',
    language: 'Python · Temporal',
    caption:
      'Workflow code is deterministic; activities own all I/O. Crash mid-flight, restart the worker, the workflow resumes from the last checkpoint.',
    lines: [
      [{ t: 'dec', v: '@workflow.defn' }],
      [{ t: 'kw', v: 'class' }, ' ', { t: 'fn', v: 'ResearchWorkflow' }, ':'],
      ['    ', { t: 'dec', v: '@workflow.run' }],
      [
        '    ',
        { t: 'kw', v: 'async def' },
        ' ',
        { t: 'fn', v: 'run' },
        '(self, inp: ResearchInput) -> ResearchReport:',
      ],
      [
        '        sub_qs = ',
        { t: 'kw', v: 'await' },
        ' workflow.execute_activity(',
      ],
      ['            decompose_question, inp.question,'],
      [
        '            start_to_close_timeout=timedelta(seconds=',
        { t: 'num', v: '120' },
        '),',
      ],
      [
        '            retry_policy=RetryPolicy(maximum_attempts=',
        { t: 'num', v: '4' },
        '),',
      ],
      ['        )'],
      ['        evidence = ['],
      [
        '            ',
        { t: 'kw', v: 'await' },
        ' workflow.execute_activity(fetch_evidence, q, ...)',
      ],
      ['            ', { t: 'kw', v: 'for' }, ' q ', { t: 'kw', v: 'in' }, ' sub_qs'],
      ['        ]'],
      [
        '        ',
        { t: 'kw', v: 'return await' },
        ' workflow.execute_activity(synthesize_answer, ...)',
      ],
    ],
  },
  {
    filename: 'routes/workspaces.py',
    language: 'Python · FastAPI',
    caption:
      'One decorator, eighty endpoints, zero per-route boilerplate. Permission checks are scope-aware and audited through the SDK.',
    lines: [
      [
        { t: 'dec', v: '@router.post' },
        '(',
        { t: 'str', v: '"/workspaces/{workspace_id}/runs"' },
        ')',
      ],
      [
        { t: 'dec', v: '@requires' },
        '(resource=',
        { t: 'str', v: '"workspace"' },
        ', action=',
        { t: 'str', v: '"execute"' },
        ')',
      ],
      [
        { t: 'kw', v: 'async def' },
        ' ',
        { t: 'fn', v: 'create_run' },
        '(',
      ],
      ['    workspace_id: UUID,'],
      ['    body: CreateRunRequest,'],
      ['    user: User = Depends(get_current_user),'],
      [') -> RunResponse:'],
      [
        '    ',
        { t: 'cmt', v: '# permission already checked + audited via @requires' },
      ],
      [
        '    ',
        { t: 'kw', v: 'return await' },
        ' runs.create(workspace_id, body, user)',
      ],
    ],
  },
  {
    filename: 'authz.fga',
    language: 'OpenFGA · DSL',
    caption:
      'Four-tier scope hierarchy as ReBAC. A grant at the org level reaches every project below it without tuple duplication.',
    lines: [
      [{ t: 'kw', v: 'model' }],
      ['  ', { t: 'kw', v: 'schema' }, ' ', { t: 'num', v: '1.1' }],
      [''],
      [{ t: 'kw', v: 'type' }, ' ', { t: 'tag', v: 'user' }],
      [''],
      [{ t: 'kw', v: 'type' }, ' ', { t: 'tag', v: 'organization' }],
      ['  ', { t: 'kw', v: 'relations' }],
      [
        '    ',
        { t: 'kw', v: 'define' },
        ' ',
        { t: 'attr', v: 'admin' },
        ': [user]',
      ],
      [
        '    ',
        { t: 'kw', v: 'define' },
        ' ',
        { t: 'attr', v: 'member' },
        ': [user] ',
        { t: 'kw', v: 'or' },
        ' admin',
      ],
      [''],
      [{ t: 'kw', v: 'type' }, ' ', { t: 'tag', v: 'project' }],
      ['  ', { t: 'kw', v: 'relations' }],
      [
        '    ',
        { t: 'kw', v: 'define' },
        ' ',
        { t: 'attr', v: 'organization' },
        ': [organization]',
      ],
      [
        '    ',
        { t: 'kw', v: 'define' },
        ' ',
        { t: 'attr', v: 'editor' },
        ': [user] ',
        { t: 'kw', v: 'or' },
        ' admin ',
        { t: 'kw', v: 'from' },
        ' organization',
      ],
      [
        '    ',
        { t: 'kw', v: 'define' },
        ' ',
        { t: 'attr', v: 'viewer' },
        ': [user] ',
        { t: 'kw', v: 'or' },
        ' member ',
        { t: 'kw', v: 'from' },
        ' organization ',
        { t: 'kw', v: 'or' },
        ' editor',
      ],
    ],
  },
];

function renderToken(token: Token, key: number) {
  if (typeof token === 'string') return <React.Fragment key={key}>{token}</React.Fragment>;
  return (
    <span key={key} className={TOKEN_CLASS[token.t]}>
      {token.v}
    </span>
  );
}

const CodeShowcase: React.FC = () => {
  return (
    <section
      id="code"
      className="relative py-14 md:py-16 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-14 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                In code
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95]">
              Voice<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed font-medium md:text-right">
            Three excerpts that show how I write — workflows, authorization, and ReBAC modeling.
          </p>
        </div>

        {/* Snippets */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {SNIPPETS.map((snippet, i) => (
            <motion.div
              key={snippet.filename}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Window */}
              <div className="rounded-xl bg-[#1a1d29] dark:bg-[#0f1117] border border-white/10 shadow-2xl shadow-primary/30 overflow-hidden">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/10">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <span className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="ml-3 font-mono text-xs text-gray-400 tracking-wide">
                    {snippet.filename}
                  </span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-gray-500">
                    {snippet.language}
                  </span>
                </div>

                {/* Code */}
                <pre className="text-[12.5px] leading-[1.65] font-mono text-gray-200 px-5 py-4 overflow-x-auto">
                  <code>
                    {snippet.lines.map((line, li) => (
                      <div key={li} className="whitespace-pre">
                        {line.length === 0 ? '\u00A0' : line.map((tok, ti) => renderToken(tok, ti))}
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Caption */}
              <p className="mt-5 text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
                {snippet.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodeShowcase;
