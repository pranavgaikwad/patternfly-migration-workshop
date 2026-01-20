import React, { useState } from 'react';
import { Button } from '@patternfly/react-core';
import {
  PlusCircleIcon,
  EditIcon,
  TrashIcon
} from '@patternfly/react-icons';

interface IconButtonsProps {
  onAdd: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const IconButtons: React.FC<IconButtonsProps> = ({
  onAdd,
  onEdit,
  onDelete
}) => {
  const [actionLog, setActionLog] = useState<string[]>([]);

  const handleAction = (action: string, callback: () => void) => {
    setActionLog(prev => [...prev, action].slice(-3)); // Keep last 3 actions
    callback();
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <Button icon={<PlusCircleIcon />}
          variant="plain"
          onClick={() => handleAction('Added item', onAdd)}
          aria-label="Add"
         />
        <Button icon={<EditIcon />}
          variant="plain"
          onClick={() => handleAction('Edited item', onEdit)}
          aria-label="Edit"
         />
        <Button icon={<TrashIcon />}
          variant="plain"
          onClick={() => handleAction('Deleted item', onDelete)}
          isDanger
          aria-label="Delete"
         />
      </div>

      {actionLog.length > 0 && (
        <div data-testid="action-log" style={{ fontSize: '12px', color: '#666' }}>
          <strong>Recent actions:</strong>
          <ul style={{ margin: '4px 0', paddingLeft: '20px' }}>
            {actionLog.map((action, idx) => (
              <li key={idx}>{action}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
