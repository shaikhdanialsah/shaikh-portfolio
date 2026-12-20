import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils'
import { ThemeContext } from './contexts/theme'
import App from './App'

const renderApp = () =>
  render(
    <ThemeContext.Provider value={[{ themeName: 'light', toggleTheme: jest.fn() }]}>
      <App />
    </ThemeContext.Provider>
  )

test('the header name links to main and the footer credit is plain text', () => {
  renderApp()
  const brand = screen.getByRole('link', { name: 'shaikhdanial_' })
  expect(brand).toHaveAttribute('href', '#main')
  expect(document.querySelector(brand.hash)).toBe(screen.getByRole('main'))
  const footer = screen.getByRole('contentinfo')
  expect(footer).toHaveTextContent(`\u00a9 ${new Date().getFullYear()} \u00b7 Created by Shaikh Danial`)
  expect(within(footer).queryByRole('link')).not.toBeInTheDocument()
})

test('the section menu links to rendered sections and closes after selection', async () => {
  renderApp()
  mockAllIsIntersecting(true)
  const nav = within(screen.getByRole('navigation', { name: 'Portfolio sections' }))
  expect(nav.queryByRole('link', { name: 'About' })).not.toBeInTheDocument()
  const highlights = screen.getByRole('list', { name: 'Profile highlights' })
  await waitFor(() => expect(within(highlights).getByText('Studied Information Technology')).toBeVisible())
  expect(within(highlights).getAllByRole('listitem')).toHaveLength(4)
  const menu = nav.getByRole('button', { name: 'Section menu' })
  fireEvent.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  nav.getAllByRole('link').forEach(link => {
    expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument()
  })
  fireEvent.click(nav.getByRole('link', { name: 'Education' }))
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(document.getElementById('education')).toHaveTextContent('Information Technology')
})
