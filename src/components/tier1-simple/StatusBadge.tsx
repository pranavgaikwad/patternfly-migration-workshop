import React, { useState } from 'react';
import { Label } from '@patternfly/react-core';

interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending';
  disabled?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  disabled = false
}) => {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    if (!disabled) {
      setClickCount(prev => prev + 1);
    }
  };

  const getColor = () => {
    switch(status) {
      case 'active': return 'green';
      case 'inactive': return 'grey';
      case 'pending': return 'orange';
      default: return 'grey';
    }
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      <Label
        color={getColor()}
        onClick={handleClick}
        isDisabled={disabled}
      >
        {status}
      </Label>
      {clickCount > 0 && (
        <span data-testid="click-count" style={{ fontSize: '12px', color: '#666' }}>
          Clicked {clickCount}x
        </span>
      )}
    </div>
  );
};
