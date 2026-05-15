import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './index';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['body', 'heading', 'caption'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Body: Story = {
  args: {
    children: 'This is body text.',
    variant: 'body',
  },
};

export const Heading: Story = {
  args: {
    children: 'This is a heading.',
    variant: 'heading',
  },
};

export const Caption: Story = {
  args: {
    children: 'This is a caption.',
    variant: 'caption',
  },
};
