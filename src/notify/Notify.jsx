import { NotificationsProvider } from './notifications/NotificationsProvider.jsx';
import NotifyButton from './NotifyButton.jsx';

export default function Notify()
{
  return (
    <NotificationsProvider>
      <NotifyButton />
    </NotificationsProvider>
  );
}
