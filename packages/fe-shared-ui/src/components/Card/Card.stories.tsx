import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './index';
import { Text } from '../Text';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: <Text>This is a card component.</Text>,
  },
};

export const WithCustomStyle: Story = {
  args: {
    children: <Text>Card with custom styles.</Text>,
    style: { padding: '32px', backgroundColor: '#e3f2fd' },
  },
};
