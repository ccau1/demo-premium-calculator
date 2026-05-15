import type { Meta, StoryObj } from '@storybook/react';
import ErrorMessage from '../components/formFields/ErrorMessage/ErrorMessage';

const meta: Meta<typeof ErrorMessage> = {
  title: 'Components/FormFields/ErrorMessage',
  component: ErrorMessage,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    message: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    message: 'This field is required',
  },
};

export const LongMessage: Story = {
  args: {
    message: 'Your password must be at least 8 characters long and contain a number, a symbol, and an uppercase letter.',
  },
};

export const Empty: Story = {
  args: {
    message: '',
  },
};
