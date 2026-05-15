import type { Meta, StoryObj } from '@storybook/react';
import TextFieldUI from '../components/formFields/TextField/ui';

const meta: Meta<typeof TextFieldUI> = {
  title: 'Components/FormFields/TextField',
  component: TextFieldUI,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
    required: { control: 'boolean' },
    attributes: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'firstName',
    label: 'First Name',
    required: false,
    attributes: {
      placeholder: 'Enter your first name',
    },
  },
};

export const Required: Story = {
  args: {
    id: 'email',
    label: 'Email Address',
    required: true,
    attributes: {
      placeholder: 'you@example.com',
    },
  },
};

export const WithLengthConstraints: Story = {
  args: {
    id: 'username',
    label: 'Username',
    required: true,
    attributes: {
      placeholder: '3-20 characters',
      minLength: 3,
      maxLength: 20,
    },
  },
};

export const Multiline: Story = {
  args: {
    id: 'bio',
    label: 'Bio',
    required: false,
    attributes: {
      placeholder: 'Tell us about yourself...',
      multiline: true,
    },
  },
};
