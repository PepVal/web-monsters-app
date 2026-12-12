import { cn } from '@/lib/utils';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface IBaseDialogProps {
  title: string;
  description: string | React.ReactNode;
  Trigger: React.ReactElement;
  cancelText?: string;
  continueText?: string;
  isDestructive?: boolean;
}

const BaseAlertDialog = ({
  title,
  description,
  Trigger,
  cancelText = 'Cancel',
  continueText = 'Continue',
  isDestructive = false,
}: IBaseDialogProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={Trigger} />
      <AlertDialogContent
        className={cn(isDestructive && 'border-destructive')}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelText}</AlertDialogCancel>
          <AlertDialogAction
            variant={isDestructive ? 'destructive' : 'default'}
          >
            {continueText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default BaseAlertDialog;
