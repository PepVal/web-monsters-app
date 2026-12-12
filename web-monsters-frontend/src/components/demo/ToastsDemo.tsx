'use client';
import { Button } from '../ui/button';
import { toast } from '@/components/ui/toast';

const ToastsDemo = () => {
  const showPromiseToast = () => {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: 'Event' }), 2000);
      }),
      {
        loading: 'Creating event…',
        success: (data) => `${data.name} created.`,
        error: 'Could not create event.',
      },
    );
  };

  return (
    <div>
      <h2 className="mb-2">Toasts or notifications</h2>
      <div className="grid grid-cols-3 gap-2">
        <Button
          onClick={() =>
            toast.add({
              title: 'Event created',
              description: 'Event has been created.',
            })
          }
        >
          Default
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              type: 'success',
              title: 'Success',
              description: 'Event has been created.',
            })
          }
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              type: 'info',
              title: 'Info',
              description: 'Arrive 10 minutes before the event.',
            })
          }
        >
          Info
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              type: 'warning',
              title: 'Warning',
              description: 'The event cannot start before 8:00 AM.',
            })
          }
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              type: 'error',
              title: 'Error',
              description: 'The event could not be created.',
              priority: 'high',
            })
          }
        >
          Error
        </Button>
        <Button variant="destructive" onClick={showPromiseToast}>
          Promise
        </Button>
      </div>
    </div>
  );
};

export default ToastsDemo;
