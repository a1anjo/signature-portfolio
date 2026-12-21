import { Pill } from './shared'

export const metadata = { title: 'Scene not found • Alan Joseph' }

export default function NotFound(){
  return <main className="missing-scene">
    <p>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">
        <path d="M2 12h24v13H2zm0-6 23-4 1 6-23 4z"/>
        <path d="M7 6 11 10M15 4.5 19 8.5M7 12l3 4m5-4 3 4M3 16.5H25" stroke="white" strokeWidth="2"/>
      </svg>
      Scene 404
    </p>
    <h1 className="serif">This scene didn’t<br/>make the final cut.</h1>
    <Pill href="/">Back home</Pill>
  </main>
}
