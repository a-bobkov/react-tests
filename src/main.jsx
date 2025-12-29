import { Profiler } from 'react'
import { createRoot } from 'react-dom/profiling'
import App from './itinerary/App.jsx'
import './main.css'

function onRender( id, phase, actualDuration, baseDuration, startTime, commitTime )
{
  console.log( id, phase, actualDuration, baseDuration, commitTime - startTime );
}

const rootElement = document.getElementById('root');

createRoot( rootElement ).render(
  <App />
)
