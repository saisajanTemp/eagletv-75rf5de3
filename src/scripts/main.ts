import { initClickTracking, initGa } from './analytics';
import { initHeader } from './header';
import { initModal } from './modal';
import { initForms } from './forms';

const gaId = document.body.dataset.ga;
if (gaId) initGa(gaId);
initHeader();
initModal();
initForms();
initClickTracking();
