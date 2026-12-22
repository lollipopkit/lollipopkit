import { mount } from 'svelte'
import './sponsor.css'
import Sponsor from './Sponsor.svelte'

const target = document.getElementById('app')
if (!target) {
  throw new Error('Missing #app container in sponsor.html')
}

const app = mount(Sponsor, { target })

export default app
