import { base, componentFileNaming } from '@bouquet/config/eslint/base';

// В UI kit каждый .tsx в src — компонент или его тест.
export default [...base, componentFileNaming(['src/**/*.tsx'])];
