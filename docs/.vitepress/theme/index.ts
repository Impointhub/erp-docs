// https://vitepress.dev/guide/custom-theme
import { h, onMounted, watch, nextTick } from 'vue'
import type { Theme } from 'vitepress'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import VersionSwitcher from './version-switcher.vue'
import ScenarioTable from './scenario-table.vue'
import ScenarioStep from './scenario-step.vue'
import Viewer from 'viewerjs'
import 'viewerjs/dist/viewer.css'
import './style.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    })
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  enhanceApp({ app, router, siteData }) {
    app.component('VersionSwitcher', VersionSwitcher)
    app.component('ScenarioTable', ScenarioTable)
    app.component('ScenarioStep', ScenarioStep)
    // ...
  },
  setup() {
    const route = useRoute()
    let viewer: Viewer | null = null

    const init = () => {
      viewer?.destroy()
      const el = document.querySelector('.vp-doc') as HTMLElement | null
      if (!el) return
      viewer = new Viewer(el, {
        navbar: true, // thumbnail strip, set false to hide
        title: false, // shows the alt text as caption
        toolbar: {
          zoomIn: 1, zoomOut: 1, oneToOne: 0, reset: 0,
          prev: 1, next: 1, rotateLeft: 0, rotateRight: 0, flipHorizontal: 0, flipVertical: 0,
        },
        transition: false,
        zIndex: 9999,
      })
    }

    onMounted(init)
    watch(() => route.path, () => nextTick(init))   // re-init on page navigation
  },
} satisfies Theme