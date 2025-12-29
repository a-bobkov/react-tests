import { useNotificationsApiContext } from './notifications/NotificationsProvider.jsx';
import './NotifyButton.css'

export default function NotifyButton()
{
  console.log(`Rendering NotifyButton`);

  const notificationsApi = useNotificationsApiContext();

  function onClick()
  {
    notificationsApi.addInfo(`Button clicked`);
  }

  return (
    <div className="Vite">
      <button onClick={ onClick }>
        click to notify
      </button>
    </div>
  );
}
