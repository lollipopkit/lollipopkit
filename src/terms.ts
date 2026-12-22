import { mount } from 'svelte'
import './privacy.css'
import Terms from './Terms.svelte'

const target = document.getElementById('app')
if (!target) {
  throw new Error('Missing #app container in terms.html')
}

const app = mount(Terms, { target })

export default app
