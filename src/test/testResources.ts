import type { LocalizationResources } from '@/services/localizationService';
import type { CommonContent } from '@/types/content';

import common from './boilerplates/common.json';
import cs from './boilerplates/cs.json';
import en from './boilerplates/en.json';

// In the app these come from the API; tests read the local dev copies instead.
export const testResources: LocalizationResources = { cs, en };

export const testCommonContent = common as CommonContent;
