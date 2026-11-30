import '@testing-library/jest-dom/vitest';

import { setCommonContent } from '@/config/content';
import { testCommonContent } from '@/test/testResources';

// The app loads this before the first render; components read it synchronously.
setCommonContent(testCommonContent);
