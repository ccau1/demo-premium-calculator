import Formate, { FormateConfig } from '../src/formate';
import { TextField } from '../src/components/formFields/TextField';
import { data as simpleMockData } from '../src/mockData/simple';

// Example 1: Create a simple form config programmatically
const config: FormateConfig = {
  form: {
    steps: [
      {
        order: 1,
        title: 'Personal Information',
        skip: () => false,
        questions: [
          {
            id: 'firstName',
            overrides: (attrs) => attrs,
          },
        ],
      },
    ],
    questions: [
      new TextField({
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
      }),
      new TextField({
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
      }),
    ],
  },
};

const formate = new Formate(config);
console.log('✅ Formate instance created');
console.log('Steps:', config.form.steps.length);
console.log('Questions:', config.form.questions.length);

// Example 2: Use the pre-built mock data
const mockFormate = new Formate(simpleMockData);
console.log('\n✅ Mock Formate instance created');
console.log('Mock steps:', simpleMockData.form.steps.length);
console.log('Mock questions:', simpleMockData.form.questions.length);

// Example 3: Inspect a TextField instance
const firstNameField = config.form.questions[0];
console.log('\n✅ First name field config:');
console.log('  ID:', firstNameField._config.id);
console.log('  Label:', firstNameField._config.label);
console.log('  Required:', firstNameField._config.required);
console.log('  Type:', firstNameField._formfieldConfig.type);
