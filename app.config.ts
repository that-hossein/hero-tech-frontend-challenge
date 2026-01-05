export default defineAppConfig({
  icon: {
    mode: 'css',
    cssLayer: 'base',
    customize: (content: string) => {
      return content.replace(/stroke="[^"]*"/g, `stroke="green"`)
    }
  }
})
