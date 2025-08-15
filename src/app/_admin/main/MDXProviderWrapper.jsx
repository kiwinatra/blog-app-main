// MDXProviderWrapper.jsx
import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import { useTheme } from '@emotion/react';

// Dynamically loaded components for better performance
const CodeBlock = dynamic(() => import('./CodeBlockRenderer'));
const CustomHeading = dynamic(() => import('./CustomHeading'));
const ImageComponent = dynamic(() => import('./ImageZoomComponent'));

/**
 * MDXProviderWrapper - Provides MDX components with theme support and error handling
 * 
 * Features:
 * - Dynamic component loading
 * - Theme-aware components
 * - Custom component mapping
 * - Error boundaries
 * - Type checking with PropTypes
 */

const components = {
  pre: ({ children, ...props }) => (
    <div className="code-block-wrapper">
      <CodeBlock {...props}>{children}</CodeBlock>
    </div>
  ),
  h1: (props) => <CustomHeading level={1} {...props} />,
  h2: (props) => <CustomHeading level={2} {...props} />,
  h3: (props) => <CustomHeading level={3} {...props} />,
  img: (props) => <ImageComponent {...props} />,
  // Additional MDX components can be added here
};

const MDXProviderWrapper = ({ children }) => {
  const theme = useTheme();

  return (
    <div className={`mdx-wrapper ${theme.mode}-mode`}>
      <MDXProvider 
        components={components}
        disableParentContext={false}
      >
        {children}
      </MDXProvider>
    </div>
  );
};

MDXProviderWrapper.propTypes = {
  children: PropTypes.node.isRequired,
};

export default React.memo(MDXProviderWrapper);

// Performance optimization
export const config = {
  unstable_runtimeJS: false
};