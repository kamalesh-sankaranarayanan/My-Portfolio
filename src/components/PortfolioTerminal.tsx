import { FormEvent, useState } from 'react';
import { CornerDownLeft, TerminalSquare } from 'lucide-react';
import { navItems, profile, projects } from '../data/portfolio';

type Result = { text: string; links?: { label: string; href: string }[] };

export function PortfolioTerminal() {
  const [command, setCommand] = useState('');
  const [result, setResult] = useState<Result>({ text: profile.title });

  function run(event: FormEvent) {
    event.preventDefault();
    const value = command.trim().toLowerCase();
    if (!value) return;
    const section = navItems.find((item) => item.toLowerCase() === value);
    if (value === 'help') {
      setResult({ text: 'Available commands', links: [...navItems.map((item) => ({ label: item.toLowerCase(), href: `#${item.toLowerCase()}` })), { label: 'resume', href: profile.resume }] });
    } else if (value === 'projects') {
      setResult({ text: `${projects.length} projects in the portfolio`, links: projects.map((project) => ({ label: project.title, href: '#projects' })) });
    } else if (value === 'resume') {
      setResult({ text: 'Current resume', links: [{ label: 'Open PDF', href: profile.resume }] });
    } else if (value === 'whoami') {
      setResult({ text: `${profile.name} / ${profile.title}` });
    } else if (value === 'clear') {
      setResult({ text: profile.title });
    } else if (section) {
      setResult({ text: section, links: [{ label: `Open ${section}`, href: `#${value}` }] });
    } else {
      setResult({ text: `Unknown command: ${command.trim()}. Available: help, whoami, resume, clear, or a section name.` });
    }
    setCommand('');
  }

  return (
    <div className="portfolio-terminal">
      <div className="terminal-caption"><TerminalSquare size={16} /><span>portfolio / explorer</span></div>
      <div className="terminal-result" role="status" aria-live="polite" aria-atomic="true">
        <p>{result.text}</p>
        {result.links && <ul>{result.links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>}
      </div>
      <form onSubmit={run} className="terminal-command">
        <span aria-hidden="true">$</span>
        <input aria-label="Portfolio command" placeholder="help" value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={100} />
        <button type="submit" className="icon-button" aria-label="Run command" title="Run command"><CornerDownLeft size={18} /></button>
      </form>
    </div>
  );
}
