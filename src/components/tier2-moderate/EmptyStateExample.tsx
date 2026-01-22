import React, { useState } from 'react';
import {
  EmptyState,
  EmptyStateBody,
  Button
} from '@patternfly/react-core';
import { SearchIcon, CheckCircleIcon } from '@patternfly/react-icons';

interface EmptyStateExampleProps {
  onAction: () => void;
}

export const EmptyStateExample: React.FC<EmptyStateExampleProps> = ({ onAction }) => {
  const [filtersCleared, setFiltersCleared] = useState(false);

  const handleClearFilters = () => {
    setFiltersCleared(true);
    onAction();

    // Reset after 2 seconds to allow re-testing
    setTimeout(() => setFiltersCleared(false), 2000);
  };

  if (filtersCleared) {
    return (
      <EmptyState  headingLevel="h2" icon={CheckCircleIcon}  titleText="Filters cleared!">
        <EmptyStateBody data-testid="success-message">
          Try searching again with updated criteria.
        </EmptyStateBody>
      </EmptyState>
    );
  }

  return (
    <EmptyState  headingLevel="h2" icon={SearchIcon}  titleText="No results found">
      <EmptyStateBody>
        Try adjusting your search criteria or filters.
      </EmptyStateBody>
      <Button variant="primary" onClick={handleClearFilters}>
        Clear filters
      </Button>
    </EmptyState>
  );
};
