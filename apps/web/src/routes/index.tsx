import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="underline">
      <h1>Hello world!</h1>
    </div>
  )
}
