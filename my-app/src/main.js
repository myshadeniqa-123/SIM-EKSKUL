import { createApp } from 'vue'
import App from './App.vue'
import MainButton from './components/mainbutton.vue'
import OptionsComponent from './components/OptionsComponent.vue'
import CompositionComponent from './components/CompositionComponent.vue'

const app = createApp(App)

app
  .component('MainButton', MainButton)
  .component('OptionsComponent', OptionsComponent)
  .component('composition-component', CompositionComponent)

app.mount('#app')
