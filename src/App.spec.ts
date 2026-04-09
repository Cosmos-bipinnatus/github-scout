import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import App from './App.vue'

// This is our practice quiz for the main app
describe('GitHub Scout App', () => {
  it('has an input box that remembers what we type', async () => {
    // We set up our Lego piece on the test table
    const wrapper = mount(App)

    // We find the input box on the screen
    const inputBox = wrapper.find('input')

    // We pretend to type 'octocat' into the box
    await inputBox.setValue('octocat')

    // We check if the box actually holds 'octocat' now
    expect(inputBox.element.value).toBe('octocat')
  })
})
