import { FormFieldConfig, FormFieldInstanceConfig } from "./FormField";

class FormFieldInstanceBase<VALUE> {
  #formfieldConfig: FormFieldConfig;
  #config: FormFieldInstanceConfig<VALUE>;

  constructor(instanceConfig: FormFieldInstanceConfig<VALUE>, formFieldConfig: FormFieldConfig) {
    this.#formfieldConfig = formFieldConfig;
    this.#config = instanceConfig;
    this.setConfig(instanceConfig);
  }

  setConfig(config: FormFieldInstanceConfig<VALUE>) {
    this.#config = config;
  }

  get id() {
    return this.#config.id;
  }

  get label() {
    return this.#config.label;
  }

  get description() {
    return this.#config.description;
  }

  get type() {
    return this.#config.type;
  }

  get required() {
    return this.#config.required;
  }

  get attributes() {
    return this.#config.attributes();
  }

  get validate() {
    return this.#config.validate;
  }
}

export default FormFieldInstanceBase;
