import './Notifications.css';

export function Notifications({ notifications })
{
  return (
    <div className="Notifications">
      { notifications.map( notification =>
        <Notification notification={ notification } />
      )}
    </div>
  );

  function Notification({ notification })
  {
    return (
      <div key={ notification.id } className={`Notification ${ notification.type }`} >
        { notification.message }
      </div>
    );
  }
}
