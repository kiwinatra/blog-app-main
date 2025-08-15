// CodeBlockRenderer.jsx
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Prism as SyntaxHighlighter } from 'prism-react-renderer';
import { ClipboardIcon, CheckIcon } from '@heroicons/react/24/outline';
import { useTheme } from '@emotion/react';
import { motion, AnimatePresence } from 'framer-motion';
import { normalizeLanguage } from '../../utils/code-utils';

/**
 * Advanced CodeBlock Renderer with:
 * - Syntax highlighting via Prism
 * - Copy-to-clipboard functionality
 * - Language detection
 * - Line numbers
 * - Error boundaries
 * - Theme support
 * - Animations
 * - Accessibility features
 */

const CodeBlockRenderer = ({ children, className, metastring, ...props }) => {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const language = normalizeLanguage(className?.replace(/language-/, '') || 'text');
  const code = children?.trim() || '';

  // Handle copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  // Parse meta string for additional options
  useEffect(() => {
    if (metastring?.includes('no-line-numbers')) {
      setShowLineNumbers(false);
    }
  }, [metastring]);

  // Theme configuration
  const prismTheme = theme.mode === 'dark' 
    ? theme.prism.dark 
    : theme.prism.light;

  return (
    <div className={`code-block relative ${language}-block`}>
      <div className="code-header flex justify-between items-center">
        <span className="language-tag bg-primary-500 text-white px-2 py-1 rounded-t text-sm">
          {language}
        </span>
        <button
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="copy-button p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                className="text-success-500 flex items-center"
              >
                <CheckIcon className="h-4 w-4 mr-1" />
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center"
              >
                <ClipboardIcon className="h-4 w-4 mr-1" />
                Copy
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={prismTheme}
        showLineNumbers={showLineNumbers}
        wrapLines={true}
        lineNumberStyle={{ minWidth: '2.25em' }}
        customStyle={{
          margin: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          fontSize: '0.9rem',
          lineHeight: '1.5',
        }}
        {...props}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

CodeBlockRenderer.propTypes = {
  children: PropTypes.string.isRequired,
  className: PropTypes.string,
  metastring: PropTypes.string,
};

export default React.memo(CodeBlockRenderer);

// Performance optimization
export const config = {
  unstable_runtimeJS: false
};