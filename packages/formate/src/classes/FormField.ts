import FormFieldInstanceBase from "./FormFieldInstanceBase";

export interface FormFieldConfig {
  type: string;
  validate: (value: unknown) => boolean;
  attributes?: {
    [attributeName: string]: {
      required: boolean;
      default: unknown;
      validate: (value: unknown) => boolean;
    }
  };
}

export interface FormFieldInstanceConfig<VALUE> {
  id: string;
  type: string;
  label: string;
  description?: string;
  required: boolean;
  validate: (value: VALUE) => boolean;
  attributes: () => object;
  formFieldAttributes?: FormFieldConfig['attributes'];
}

class FormField<VALUE> {
  private _config: FormFieldConfig;

  constructor(config: FormFieldConfig) {
    this._config = config;
    this.setConfig(config);
  }

  setConfig(config: FormFieldConfig) {
    this._config = config;
  }

  getConfig() {
    return this._config;
  }

  factory() {
    const config = this.getConfig();

    return formFieldInstanceFactory<VALUE>(config);
  }
}

const formFieldInstanceFactory = <VALUE>(formFieldConfig: FormFieldConfig) => {
  return class FormFieldInstance extends FormFieldInstanceBase<VALUE> {
    constructor(instanceConfig: FormFieldInstanceConfig<VALUE>) {
      super(instanceConfig, formFieldConfig);
    }
  };
}

export default FormField;
