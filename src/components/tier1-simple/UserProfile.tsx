import React from 'react';
import {
  Content,
  Card,
  CardBody
} from '@patternfly/react-core';

interface UserProfileProps {
  name: string;
  role: string;
  email: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ name, role, email }) => {
  return (
    <Card>
      <CardBody>
        <Content>
          <Content component="h2">{name}</Content>
          <Content component="p">{role}</Content>
          <Content component="small">{email}</Content>
        </Content>
      </CardBody>
    </Card>
  );
};
