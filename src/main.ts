import './app.scss';
import App from './App.svelte';
import { mount } from 'svelte';

import { getLocale, registerLocaleChoice } from './lib/i18n';

registerLocaleChoice();
document.documentElement.lang = getLocale();

const app = mount(App, { target: document.getElementById('app')! });

export default app;
