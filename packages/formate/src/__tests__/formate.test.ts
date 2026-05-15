import { describe, it, expect } from 'vitest';
import Formate, { FormateConfig } from '../formate';
import FormField from '../classes/FormField';
import { TextField } from '../components/formFields/TextField';
import { NumberField } from '../components/formFields/NumberField';
import { SelectField } from '../components/formFields/SelectField';
import { data as simpleMockData } from '../mockData/simple';

describe('Formate', () => {
  it('should instantiate with a config', () => {
    const config: FormateConfig = {
      form: {
        steps: [],
        questions: [],
      },
      locales: {},
    };
    const formate = new Formate(config);
    expect(formate).toBeInstanceOf(Formate);
  });

  it('should load config without throwing', () => {
    const config: FormateConfig = {
      form: {
        steps: [
          {
            order: 1,
            title: 'Test Step',
            skip: () => false,
            questions: [],
          },
        ],
        questions: [],
      },
      locales: {},
    };
    const formate = new Formate(config);
    expect(() => formate.loadConfig(config)).not.toThrow();
  });
});

describe('FormField', () => {
  it('should create a FormField with config', () => {
    const field = new FormField<string>({
      type: 'text',
      validate: (value) => typeof value === 'string',
    });

    expect(field).toBeInstanceOf(FormField);
    expect(field.getConfig().type).toBe('text');
  });

  it('should update config with setConfig', () => {
    const field = new FormField<string>({
      type: 'text',
      validate: (value) => typeof value === 'string',
    });

    field.setConfig({
      type: 'email',
      validate: (value) => typeof value === 'string' && value.includes('@'),
    });

    expect(field.getConfig().type).toBe('email');
  });

  it('should produce a factory class that extends FormFieldInstanceBase', () => {
    const field = new FormField<string>({
      type: 'text',
      validate: (value) => typeof value === 'string',
    });

    const InstanceClass = field.factory();
    const instance = new InstanceClass({
      id: 'test',
      type: 'text',
      label: 'Test',
      required: true,
      validate: (value) => value.length > 0,
      attributes: () => ({}),
    });

    expect(instance.id).toBe('test');
    expect(instance.label).toBe('Test');
  });
});

describe('TextField', () => {
  it('should create a TextField instance', () => {
    const field = new TextField({
      id: 'username',
      type: 'text',
      label: 'Username',
      required: true,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({
        placeholder: 'Enter username',
        minLength: 3,
        maxLength: 20,
      }),
    });

    expect(field.id).toBe('username');
    expect(field.label).toBe('Username');
  });

  it('should validate text attributes', () => {
    const instance = new TextField({
      id: 'test',
      type: 'text',
      label: 'Test',
      required: false,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({}),
    });
    expect(instance.type).toBe('text');
    expect(instance.validate('hello')).toBe(true);
    expect(instance.validate('')).toBe(false);
  });
});

describe('mockData', () => {
  it('should have a valid simple mock data structure', () => {
    expect(simpleMockData.form.steps).toHaveLength(3);
    expect(simpleMockData.form.steps[0].title).toBe('step_1_title');
    expect(simpleMockData.form.questions).toHaveLength(11);
    expect(simpleMockData.form.questions[0].id).toBe('fullName');
    expect(simpleMockData.locales?.['step_1_title']).toBe('Personal Information');
    expect(simpleMockData.locales?.['fullName_label']).toBe('Full Name');
  });
});

describe('NumberField', () => {
  it('should create a NumberField instance', () => {
    const field = new NumberField({
      id: 'age',
      type: 'number',
      label: 'Age',
      required: true,
      validate: (value) => typeof value === 'number' && value >= 18 && value <= 100,
      attributes: () => ({
        placeholder: 'Enter age',
        min: 18,
        max: 100,
      }),
    });

    expect(field.id).toBe('age');
    expect(field.label).toBe('Age');
    expect(field.type).toBe('number');
  });

  it('should validate number values', () => {
    const instance = new NumberField({
      id: 'test',
      type: 'number',
      label: 'Test',
      required: false,
      validate: (value) => typeof value === 'number' && value >= 10,
      attributes: () => ({}),
    });
    expect(instance.validate(15)).toBe(true);
    expect(instance.validate(5)).toBe(false);
    expect(instance.validate('15')).toBe(false);
  });
});

describe('SelectField', () => {
  it('should create a SelectField instance', () => {
    const field = new SelectField({
      id: 'gender',
      type: 'select',
      label: 'Gender',
      required: true,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ],
      }),
    });

    expect(field.id).toBe('gender');
    expect(field.label).toBe('Gender');
    expect(field.type).toBe('select');
  });

  it('should validate select values', () => {
    const instance = new SelectField({
      id: 'test',
      type: 'select',
      label: 'Test',
      required: false,
      validate: (value) => typeof value === 'string' && value.length > 0,
      attributes: () => ({
        options: [
          { label: 'Option A', value: 'a' },
        ],
      }),
    });
    expect(instance.validate('a')).toBe(true);
    expect(instance.validate('')).toBe(false);
  });
});
