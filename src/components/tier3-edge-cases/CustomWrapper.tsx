import React from 'react';
import { Content, ContentVariants } from '@patternfly/react-core';

interface CustomTextProps {
  children: React.ReactNode;
  emphasis?: boolean;
  variant?: ContentVariants;
}

/**
 * Custom wrapper that adds organization-specific behavior.
 */
export const CustomText: React.FC<CustomTextProps> = ({
  children,
  emphasis = false,
  variant = ContentVariants.p
}) => {
  return (
    <Content
      component={variant}
      className={emphasis ? 'custom-emphasis' : ''}
    >
      {children}
    </Content>
  );
};

// Example usage in consuming code
export const ConsumerComponent: React.FC = () => {
  return (
    <div>
      <CustomText emphasis>Important text</CustomText>
      <CustomText variant={ContentVariants.h3}>Heading</CustomText>
    </div>
  );
};
