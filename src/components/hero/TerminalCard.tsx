import { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';

export const TerminalCard = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'stack' | 'philosophy' | 'workflow'>('stack');

  const copyCode = () => {
    navigator.clipboard.writeText(`// CodeNationz Enterprise Stack
const developer = {
  brand: "CodeNationz Enterprise",
  role: "Full-Stack Web Developer",
  focus: ["Clean Code", "Business Systems", "Secure CRUD", "Modern UI"],
  primaryStack: {
    frontend: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    backend: ["PHP", "MySQL", "Relational DB", "Session Auth"],
    tools: ["VS Code", "Git", "GitHub", "XAMPP", "Cloudinary"]
  },
  mission: "Transforming real-world problems into robust digital solutions."
};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-[#0c1311] border border-[#1d3128] overflow-hidden shadow-2xl text-xs font-mono">
      {/* Terminal Title Bar */}
      <div className="bg-[#121f1a] px-4 py-3 border-b border-[#1c3027] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ef4444]/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#f59e0b]/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#10b981]/80 inline-block"></span>
          </div>
          <div className="flex items-center gap-1.5 text-[#738a80] ml-2 text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-300 font-semibold">codenationz.dev</span>
            <span>::</span>
            <span>bash ~ fullstack-spec</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyCode}
            title="Copy Developer Object"
            className="flex items-center gap-1 text-[10px] text-[#788e84] hover:text-[#F5F7F5] bg-[#162721] px-2 py-1 rounded transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Terminal Quick Switcher */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#090f0d] border-b border-[#182822] text-[11px]">
        <button
          onClick={() => setActiveTab('stack')}
          className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
            activeTab === 'stack' ? 'bg-[#173F35] text-emerald-300 font-semibold' : 'text-[#62776e] hover:text-[#c4d1cb]'
          }`}
        >
          stack.json
        </button>
        <button
          onClick={() => setActiveTab('philosophy')}
          className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
            activeTab === 'philosophy' ? 'bg-[#173F35] text-emerald-300 font-semibold' : 'text-[#62776e] hover:text-[#c4d1cb]'
          }`}
        >
          philosophy.ts
        </button>
        <button
          onClick={() => setActiveTab('workflow')}
          className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
            activeTab === 'workflow' ? 'bg-[#173F35] text-emerald-300 font-semibold' : 'text-[#62776e] hover:text-[#c4d1cb]'
          }`}
        >
          pipeline.sh
        </button>
      </div>

      {/* Code Editor Body */}
      <div className="p-4 sm:p-5 overflow-x-auto text-[11px] leading-relaxed">
        {activeTab === 'stack' && (
          <div className="space-y-1">
            <p className="text-[#556960]">// CodeNationz Enterprise Technical Manifest</p>
            <p>
              <span className="text-purple-400">const</span>{' '}
              <span className="text-amber-300">developer</span> = &#123;
            </p>
            <p className="pl-4">
              <span className="text-[#89a296]">brand:</span>{' '}
              <span className="text-emerald-300">&quot;CodeNationz Enterprise&quot;</span>,
            </p>
            <p className="pl-4">
              <span className="text-[#89a296]">role:</span>{' '}
              <span className="text-emerald-300">&quot;Full-Stack Web Developer&quot;</span>,
            </p>
            <p className="pl-4">
              <span className="text-[#89a296]">frontend:</span> [
              <span className="text-emerald-400">&quot;HTML5&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;CSS3&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;JavaScript&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;Responsive UI&quot;</span>],
            </p>
            <p className="pl-4">
              <span className="text-[#89a296]">backend:</span> [
              <span className="text-emerald-400">&quot;PHP&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;MySQL&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;Database Design&quot;</span>,{' '}
              <span className="text-emerald-400">&quot;CRUD&quot;</span>],
            </p>
            <p className="pl-4">
              <span className="text-[#89a296]">security:</span> &#123;
            </p>
            <p className="pl-8">
              <span className="text-[#89a296]">sqlInjectionProtection:</span>{' '}
              <span className="text-emerald-400 font-bold">true</span>,{' '}
              <span className="text-[#556960]">// PDO Prepared Statements</span>
            </p>
            <p className="pl-8">
              <span className="text-[#89a296]">serverSideValidation:</span>{' '}
              <span className="text-emerald-400 font-bold">true</span>,
            </p>
            <p className="pl-8">
              <span className="text-[#89a296]">passwordHashing:</span>{' '}
              <span className="text-emerald-300">&quot;bcrypt&quot;</span>
            </p>
            <p className="pl-4">&#125;,</p>
            <p className="pl-4">
              <span className="text-[#89a296]">availability:</span>{' '}
              <span className="text-emerald-300 font-semibold">&quot;Accepting New Projects&quot;</span>
            </p>
            <p>&#125;;</p>
          </div>
        )}

        {activeTab === 'philosophy' && (
          <div className="space-y-1 text-[#b5c5bd]">
            <p className="text-[#556960]">// Engineering Philosophy</p>
            <p>
              <span className="text-purple-400">export function</span>{' '}
              <span className="text-amber-300">buildSolution</span>(clientGoal) &#123;
            </p>
            <p className="pl-4 text-[#89a296]">
              return &#123;
            </p>
            <p className="pl-8">
              cleanCode: <span className="text-emerald-400">true</span>,
            </p>
            <p className="pl-8">
              userExperience: <span className="text-emerald-300">&quot;Intuitive & responsive&quot;</span>,
            </p>
            <p className="pl-8">
              businessImpact: <span className="text-emerald-300">&quot;Measurable operational value&quot;</span>,
            </p>
            <p className="pl-8">
              maintainable: <span className="text-emerald-400">true</span>
            </p>
            <p className="pl-4 text-[#89a296]">&#125;;</p>
            <p>&#125;</p>
          </div>
        )}

        {activeTab === 'workflow' && (
          <div className="space-y-1 text-[#8fa79c]">
            <p className="text-[#556960]"># CodeNationz Deployment Pipeline</p>
            <p><span className="text-emerald-400">$</span> git checkout -b feature/production-ready</p>
            <p><span className="text-emerald-400">$</span> php -l backend/routes/*.php <span className="text-emerald-400">[Syntax Check: PASS]</span></p>
            <p><span className="text-emerald-400">$</span> mysql -u root -p database_migrations &lt; schema.sql <span className="text-emerald-400">[OK]</span></p>
            <p><span className="text-emerald-400">$</span> echo &quot;Ready for deployment to staging/production&quot;</p>
          </div>
        )}
      </div>

      {/* Terminal Status Bar */}
      <div className="px-4 py-2 bg-[#0a110f] border-t border-[#172721] flex items-center justify-between text-[10px] text-[#637970]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-emerald-400 font-medium">PHP 8.x • MySQL • Modern Web</span>
        </div>
        <span>UTF-8 • CRLF</span>
      </div>
    </div>
  );
};
