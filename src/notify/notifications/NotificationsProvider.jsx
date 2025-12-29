import { createContext, useContext } from 'react';
import { useNotificationsState } from './useNotificationsState.jsx';
import { Notifications } from './Notifications.jsx';

const NotificationsApiContext = createContext(null);

export function useNotificationsApiContext()
{
  return useContext( NotificationsApiContext );
}

export function NotificationsProvider({ children })
{
  console.log(`Running NotificationsProvider`);

  const { notifications, notificationsApi, removeNotification } = useNotificationsState();

  return (
    <>
      <NotificationsApiContext value={ notificationsApi }>
        { children }
      </NotificationsApiContext>
      <Notifications
        notifications={ notifications }
        removeNotification={ removeNotification }
      />
    </>
  );
}
