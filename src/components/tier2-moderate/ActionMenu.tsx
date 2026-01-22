import React, { useState } from 'react';
import {
  Dropdown,
  DropdownItem,
  DropdownList,
  MenuToggle
} from '@patternfly/react-core';
import { EllipsisVIcon } from '@patternfly/react-icons';

interface ActionMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  disabled?: boolean;
}

export const ActionMenu: React.FC<ActionMenuProps> = ({
  onEdit,
  onDelete,
  disabled = false
}) => {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState<string>('');

  const handleEdit = () => {
    setLastAction('Edit');
    onEdit();
    setOpen(false);
  };

  const handleDelete = () => {
    setLastAction('Delete');
    onDelete();
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Dropdown
        isOpen={open}
        onOpenChange={(isOpen) => setOpen(isOpen)}
        toggle={(toggleRef) => (
          <MenuToggle
            ref={toggleRef}
            variant="plain"
            isDisabled={disabled}
            onClick={() => setOpen(!open)}
          >
            <EllipsisVIcon />
          </MenuToggle>
        )}
      >
        <DropdownList>
          <DropdownItem onClick={handleEdit}>Edit</DropdownItem>
          <DropdownItem onClick={handleDelete}>Delete</DropdownItem>
        </DropdownList>
      </Dropdown>
      {lastAction && (
        <span data-testid="last-action" style={{ fontSize: '14px', color: '#666' }}>
          Last action: {lastAction}
        </span>
      )}
    </div>
  );
};
