'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Check } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 scroll-smooth">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-semibold">JitUI</span>
        </div>
        <Link
          href="/dashboard"
          className="px-5 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors"
        >
          Try Demo
        </Link>
      </nav>

      {/* Hero */}
      <main className="max-w-5xl mx-auto px-8 pt-16 pb-24">
        {/* Stats Banner */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 text-center animate-fade-in">
          <div>
            <div className="text-4xl font-bold text-red-500">1B+</div>
            <div className="text-sm text-zinc-500">people with disabilities</div>
          </div>
          <div className="w-px bg-zinc-200" />
          <div>
            <div className="text-4xl font-bold text-zinc-400">1</div>
            <div className="text-sm text-zinc-500">rigid interface</div>
          </div>
          <div className="w-px bg-zinc-200" />
          <div>
            <div className="text-4xl font-bold text-zinc-400">1M+</div>
            <div className="text-sm text-zinc-500">diverse users ignored</div>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Software is <span className="text-zinc-400">one-size-fits-all</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              We're changing that
            </span>
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10">
            JitUI is an SDK that brings AI-powered adaptive interfaces to any app.
            The AI understands user intent and generates personalized, accessible UIs in real-time.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-xl text-lg font-medium hover:bg-zinc-800 transition-all hover:scale-105"
          >
            Try the Demo
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* How It Works */}
        <div className="mb-24" id="how-it-works">
          <h2 className="text-2xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-zinc-500 text-center mb-12">Three steps to adaptive interfaces</p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center text-lg font-bold mb-4">1</div>
              <h3 className="text-lg font-semibold mb-2">Scan your codebase</h3>
              <p className="text-zinc-500 text-sm mb-4">Run one command. We analyze your app and generate a platform spec.</p>
              <div className="bg-zinc-900 rounded-lg p-3 font-mono text-sm text-green-400">
                $ npx jitui init
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center text-lg font-bold mb-4">2</div>
              <h3 className="text-lg font-semibold mb-2">Add to your /ai page</h3>
              <p className="text-zinc-500 text-sm mb-4">Import the SDK and configure your connectors. That's it.</p>
              <div className="bg-zinc-900 rounded-lg p-3 font-mono text-xs text-zinc-300">
                <span className="text-purple-400">import</span> {'{'}JituiChat{'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'@jitui/react'</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center text-lg font-bold mb-4">3</div>
              <h3 className="text-lg font-semibold mb-2">Deploy</h3>
              <p className="text-zinc-500 text-sm mb-4">Every user now has a personalized AI assistant that adapts to their needs.</p>
              <div className="bg-zinc-900 rounded-lg p-3 font-mono text-sm text-green-400">
                $ npm run build
              </div>
            </div>
          </div>
        </div>

        {/* Code Preview */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-center mb-4">10 Lines of Code</h2>
          <p className="text-zinc-500 text-center mb-8">Full AI assistant with accessibility, voice, memory, and tool integrations</p>

          <div className="bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800 border-b border-zinc-700">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm text-zinc-400 ml-2">app/ai/page.tsx</span>
            </div>
            <pre className="p-6 text-sm overflow-x-auto text-zinc-300">
              <code>
<span className="text-zinc-500">{'// Platform spec generated by: npx jitui init'}</span>
{'\n'}<span className="text-purple-400">import</span> {'{ JituiChat }'} <span className="text-purple-400">from</span> <span className="text-green-400">'@jitui/react'</span>;
{'\n'}<span className="text-purple-400">import</span> platformSpec <span className="text-purple-400">from</span> <span className="text-green-400">'./platform-spec.json'</span>;
{'\n'}
{'\n'}<span className="text-zinc-500">{'// MCP Tool Connectors'}</span>
{'\n'}<span className="text-purple-400">const</span> connectors = {'{'}
{'\n'}  <span className="text-blue-400">gmail</span>: {'{ actions: [\'send_email\', \'read_emails\'] }'},
{'\n'}  <span className="text-blue-400">slack</span>: {'{ actions: [\'send_message\', \'read_channels\'] }'},
{'\n'}  <span className="text-blue-400">notion</span>: {'{ actions: [\'create_page\', \'read_database\'] }'},
{'\n'}  <span className="text-blue-400">calendar</span>: {'{ actions: [\'create_event\', \'list_events\'] }'},
{'\n'}{'}'};
{'\n'}
{'\n'}<span className="text-purple-400">export default function</span> <span className="text-yellow-400">AIPage</span>() {'{'}
{'\n'}  <span className="text-purple-400">return</span> (
{'\n'}    {'<'}<span className="text-blue-400">JituiChat</span>
{'\n'}      spec={'{'}platformSpec{'}'}
{'\n'}      connectors={'{'}connectors{'}'}
{'\n'}      accessibility={'{'}{'{ presets: [\'high-contrast\', \'dyslexia\', \'motor\'] }'}
{'\n'}      memory={'{'}{'{ enabled: true }'}{'}'} {'/>'}
{'\n'}  );
{'\n'}{'}'}
              </code>
            </pre>
          </div>
        </div>

        {/* Features */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-center mb-4">What You Get</h2>
          <p className="text-zinc-500 text-center mb-12">Everything handled by the SDK</p>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Voice input & output (TTS/STT)',
              'Real-time UI generation based on intent',
              'Accessibility presets (WCAG 2.1 AA)',
              'User memory & personalization',
              'External tool connectors (Gmail, Slack, Notion)',
              'Knowledge graph of user patterns',
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 bg-zinc-50 border border-zinc-200 rounded-xl p-4 hover:bg-zinc-100 transition-colors">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-zinc-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Problem / Solution */}
        <div className="grid md:grid-cols-2 gap-6 mb-24">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-red-600 mb-4">The Problem</h3>
            <ul className="space-y-3 text-zinc-600">
              <li>• Rigid, one-size-fits-all interfaces</li>
              <li>• 1 billion people with disabilities excluded</li>
              <li>• High cognitive load, no personalization</li>
              <li>• Context switching between tools</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-green-600 mb-4">Our Solution</h3>
            <ul className="space-y-3 text-zinc-600">
              <li>• AI generates adaptive interfaces</li>
              <li>• Accessibility-first, WCAG compliant</li>
              <li>• Learns user patterns & preferences</li>
              <li>• Integrates tools into one interface</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-xl text-lg font-medium hover:bg-zinc-800 transition-all hover:scale-105"
          >
            Try the Live Demo
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-zinc-400 text-sm mt-4">See the dashboard, then try the AI assistant</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-zinc-500">
          <span>JitUI</span>
          <span>Built for INTUition 2026</span>
        </div>
      </footer>
    </div>
  );
}
