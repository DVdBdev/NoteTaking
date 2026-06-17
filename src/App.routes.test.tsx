import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('application routing', () => {
  test('the Library page renders', () => {
    renderAt('/library')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Library',
      }),
    ).toBeInTheDocument()
  })

  test('the Library empty state renders', () => {
    renderAt('/library')

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Your library is empty',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Create a book for a course, subject, project, or anything else you want to learn.',
      ),
    ).toBeInTheDocument()
  })

  test('clicking Settings opens the Settings page', async () => {
    const user = userEvent.setup()
    renderAt('/library')

    await user.click(screen.getByRole('link', { name: 'Settings' }))

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Settings',
      }),
    ).toBeInTheDocument()
  })

  test('clicking Library returns to the Library page', async () => {
    const user = userEvent.setup()
    renderAt('/settings')

    await user.click(screen.getByRole('link', { name: 'Library' }))

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Library',
      }),
    ).toBeInTheDocument()
  })

  test('an unknown route renders the Not Found page', () => {
    renderAt('/missing-route')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Page not found',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('The page you were looking for does not exist.')).toBeInTheDocument()
  })

  test('the Return to library action works', async () => {
    const user = userEvent.setup()
    renderAt('/another-missing-route')

    await user.click(screen.getByRole('link', { name: 'Return to library' }))

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Library',
      }),
    ).toBeInTheDocument()
  })
})
