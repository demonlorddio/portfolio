'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Terminal, X, Minimize, Maximize } from 'lucide-react';

interface TerminalLine {
  text: string;
  isCommand?: boolean;
  isOutput?: boolean;
  delay?: number;
}

export default function TerminalHeader() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const commands = {
    help: () => [
      { text: 'Available commands:', isOutput: true },
      { text: '  about     - Show about information', isOutput: true },
      { text: '  projects  - List featured projects', isOutput: true },
      { text: '  skills    - Show technical skills', isOutput: true },
      { text: '  contact   - Show contact information', isOutput: true },
      { text: '  clear     - Clear terminal', isOutput: true },
      { text: '  help      - Show this help', isOutput: true },
      { text: '  sudo      - Try it ;)', isOutput: true },
    ],
    about: () => [
      { text: portfolioData.hero.name, isOutput: true },
      { text: portfolioData.hero.title, isOutput: true },
      { text: portfolioData.hero.tagline, isOutput: true },
    ],
    projects: () => [
      { text: 'Featured Projects:', isOutput: true },
      ...portfolioData.projects
        .filter(p => p.featured)
        .map(p => ({ text: `  • ${p.title} - ${p.description.slice(0, 60)}...`, isOutput: true })),
    ],
    skills: () => [
      { text: 'Technical Skills:', isOutput: true },
      { text: `  Frontend: ${portfolioData.skills.filter(s => s.category === 'frontend').map(s => s.name).join(', ')}`, isOutput: true },
      { text: `  Backend: ${portfolioData.skills.filter(s => s.category === 'backend').map(s => s.name).join(', ')}`, isOutput: true },
      { text: `  Tools: ${portfolioData.skills.filter(s => s.category === 'tools').map(s => s.name).join(', ')}`, isOutput: true },
    ],
    contact: () => [
      { text: 'Contact:', isOutput: true },
      ...portfolioData.socialLinks.map(s => ({ text: `  ${s.label}: ${s.url}`, isOutput: true })),
    ],
    clear: () => {
      setLines([]);
      setShowPrompt(true);
      return [];
    },
    sudo: () => [
      { text: 'Nice try! 😄', isOutput: true },
      { text: 'You don\'t have sudo privileges here.', isOutput: true },
    ],
  };

  const typeLine = (line: TerminalLine, index: number) => {
    return new Promise<void>((resolve) => {
      setIsTyping(true);
      const text = line.text;
      let charIndex = 0;

      const typeChar = () => {
        if (charIndex <= text.length) {
          setLines(prev => {
            const newLines = [...prev];
            newLines[index] = { ...newLines[index], text: text.slice(0, charIndex) };
            return newLines;
          });
          charIndex++;
          setTimeout(typeChar, 15 + Math.random() * 30);
        } else {
          setIsTyping(false);
          resolve();
        }
      };

      setTimeout(typeChar, line.delay || 0);
    });
  };

  const runSequence = async () => {
    const welcomeLines: TerminalLine[] = [
      { text: `Last login: ${new Date().toLocaleString()} on ttys000`, isOutput: true, delay: 100 },
      { text: '', isOutput: true, delay: 100 },
      ...portfolioData.terminal.welcomeMessage.map((msg, i) => ({ text: msg, isOutput: true, delay: i * 300 })),
      { text: `${portfolioData.terminal.username}@${portfolioData.terminal.hostname}:~${portfolioData.terminal.promptSymbol} `, isCommand: true, delay: 500 },
    ];

    setLines(welcomeLines);

    for (let i = 0; i < welcomeLines.length; i++) {
      await typeLine(welcomeLines[i], i);
    }

    setShowPrompt(true);
    inputRef.current?.focus();
  };

  useEffect(() => {
    runSequence();
  }, []);

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) {
      setShowPrompt(true);
      return;
    }

    // Add command to history
    setCommandHistory(prev => [...prev.slice(-50), trimmed]);
    setHistoryIndex(-1);

    // Show the command
    setLines(prev => [...prev, { text: `${portfolioData.terminal.username}@${portfolioData.terminal.hostname}:~${portfolioData.terminal.promptSymbol} ${cmd}`, isCommand: true }]);

    // Scroll to bottom
    setTimeout(() => {
      containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' });
    }, 50);

    // Execute command
    const commandFn = commands[trimmed as keyof typeof commands];
    if (commandFn) {
      const results = commandFn();
      if (results.length > 0) {
        const outputLines: TerminalLine[] = results.map((r, i) => ({ ...r, delay: i * 100 }));
        const startIndex = lines.length + 1;
        setLines(prev => [...prev, ...outputLines]);

        for (let i = 0; i < outputLines.length; i++) {
          await typeLine(outputLines[i], startIndex + i);
        }
      }
    } else {
      setLines(prev => [...prev, { text: `Command not found: ${cmd}. Type "help" for available commands.`, isOutput: true }]);
    }

    setShowPrompt(true);
    setUserInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setShowPrompt(false);
      handleCommand(userInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setUserInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setUserInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setUserInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple tab completion for commands
      const matches = Object.keys(commands).filter(c => c.startsWith(userInput.toLowerCase()));
      if (matches.length === 1) {
        setUserInput(matches[0]);
      } else if (matches.length > 1) {
        setLines(prev => [...prev, { text: matches.join('  '), isOutput: true }]);
      }
    }
  };

  useEffect(() => {
    // Initial focus set from runSequence, no need to re-run on every render
    if (lines.length === 0) {
      inputRef.current?.focus();
    }
  }, []);

  const scrollToBottom = () => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Terminal Window */}
      <div className="rounded-t-lg card overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--color-border)] bg-[var(--color-secondary)]/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-destructive)' }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-warning)' }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
          </div>
          <div className="flex-1 text-center text-xs text-[var(--color-muted-foreground)] font-mono">
            {portfolioData.terminal.username}@{portfolioData.terminal.hostname}:~          </div>
          <div className="flex gap-1">
            <button className="w-3 h-3 rounded-full bg-[var(--color-muted)] hover:bg-[var(--color-muted-foreground)]/50 transition-colors" aria-label="Minimize" />
            <button className="w-3 h-3 rounded-full bg-[var(--color-muted)] hover:bg-[var(--color-muted-foreground)]/50 transition-colors" aria-label="Maximize" />
            <button className="w-3 h-3 rounded-full bg-[var(--color-muted)] hover:bg-[var(--color-destructive)] transition-colors" aria-label="Close" />
          </div>
        </div>

        {/* Terminal Content */}
        <div
          ref={containerRef}
          className="p-3 sm:p-4 font-mono text-xs sm:text-sm min-h-[200px] max-h-[350px] overflow-y-auto overflow-x-hidden bg-[var(--color-background)]"
          style={{ fontFamily: '"JetBrains Mono", "Fira Code", monospace', color: 'var(--color-primary)' }}
        >
          <div className="space-y-1">
            {lines.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex gap-2 items-start min-w-0"
              >
                <span className="text-[var(--color-muted-foreground)] whitespace-pre">
                  {line.isCommand ? `${portfolioData.terminal.username}@${portfolioData.terminal.hostname}:~${portfolioData.terminal.promptSymbol} ` : ''}
                </span>
                <span
                  className={`${line.isCommand ? 'text-[var(--color-foreground)]' : ''} ${line.isOutput ? 'text-[var(--color-muted-foreground)]' : ''} whitespace-pre-wrap min-w-0 break-words`}
                >
                  {line.text}
                </span>
              </motion.div>
            ))}

            {showPrompt && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-2 items-center"
              >
                <span className="text-[var(--color-primary)] whitespace-pre">
                  {portfolioData.terminal.username}@{portfolioData.terminal.hostname}:~${portfolioData.terminal.promptSymbol}
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={userInput}
                  onChange={e => setUserInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 min-w-0 bg-transparent border-none outline-none text-[var(--color-foreground)] font-mono text-xs sm:text-sm caret-blink"
                  style={{ fontFamily: 'inherit', caretColor: 'var(--color-primary)' }}
                  autoFocus
                  spellCheck={false}
                />
                <span className="w-2 h-4 animate-pulse" aria-hidden="true" style={{ backgroundColor: 'var(--color-primary)' }} />
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Keyboard hint */}
      <p className="text-center text-xs text-[var(--color-muted-foreground)] mt-3 font-mono">
        Type <kbd className="px-1.5 py-0.5 rounded text-[var(--color-foreground)] border border-[var(--color-border)] bg-[var(--color-secondary)]">help</kbd> for commands
      </p>
    </div>
  );
}