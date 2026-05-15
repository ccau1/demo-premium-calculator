import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { TextField } from '../components/formFields/TextField';
import ErrorMessage from '../components/formFields/ErrorMessage/ErrorMessage';
import Formate from '../components/Formate';
import type { FormateConfig } from '../formate';
import { data as simpleMockData } from '../mockData/simple';

const meta: Meta<typeof Formate> = {
  title: 'Formate/Form',
  component: Formate,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const AutoWizard: Story = {
  args: {
    config: simpleMockData,
  },
};

export const AutoInline: Story = {
  args: {
    config: {
      ...simpleMockData,
      form: {
        ...simpleMockData.form,
        step_type: 'inline',
      },
    } as FormateConfig,
  },
};

export const CustomForm: Story = {
  render: () => {
    const firstName = new TextField({
      id: 'firstName',
      type: 'text',
      label: 'First Name',
      required: true,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({
        placeholder: 'Enter your first name',
        minLength: 1,
        maxLength: 50,
      }),
    });

    const lastName = new TextField({
      id: 'lastName',
      type: 'text',
      label: 'Last Name',
      required: true,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({
        placeholder: 'Enter your last name',
        minLength: 1,
        maxLength: 50,
      }),
    });

    const questions = [firstName, lastName];

    return (
      <div style={{ maxWidth: 480, margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
        <h2>Custom Form</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {questions.map((q) => {
            const attrs = q.attributes;
            return (
              <div key={q.id}>
                <label
                  htmlFor={q.id}
                  style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}
                >
                  {q.label}
                  {q.required && <span style={{ color: 'red' }}> *</span>}
                </label>
                <input
                  id={q.id}
                  type="text"
                  placeholder={(attrs as any).placeholder || ''}
                  minLength={(attrs as any).minLength}
                  maxLength={(attrs as any).maxLength}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 4,
                    border: '1px solid #ccc',
                    fontSize: 14,
                  }}
                />
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 24 }}>
          <ErrorMessage message="This is a sample error message for the form." />
        </div>
      </div>
    );
  },
};
