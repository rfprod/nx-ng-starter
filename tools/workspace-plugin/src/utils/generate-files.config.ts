interface IGeneratedFilesConfig {
  /** Template file suffix. Empty string defaults to `__tmpl__` */
  tmpl: string;
  /** Original name containing a prefix. */
  name: string;
  /** Kebab-case name without a prefix. */
  kebabCaseName: string;
  /** Pascal-case name without a prefix. */
  pascalCaseName: string;
  /** Camel-case name without a prefix. */
  camelCaseName: string;
  /** Upper-case name without a prefix. */
  upperCaseName: string;
}

/**
 * Creates generate files configuration object.
 * @param name library name
 * @param prefix library name prefix that should be removed from names
 */
export const generateFilesConfig = (name: string, prefix: string): IGeneratedFilesConfig => {
  const kebabCaseName = name.replace(prefix, '');
  const pascalCaseName = kebabCaseName
    .split('-')
    .map(item => `${item[0].toUpperCase()}${item.slice(1)}`)
    .join('');
  const camelCaseName = kebabCaseName
    .split('-')
    .map((item, index) => (index === 0 ? item : `${item[0].toUpperCase()}${item.slice(1)}`))
    .join('');
  const upperCaseName = kebabCaseName
    .split('-')
    .map(item => item.toUpperCase())
    .join('_');

  return {
    tmpl: '',
    name,
    kebabCaseName,
    pascalCaseName,
    camelCaseName,
    upperCaseName,
  };
};
