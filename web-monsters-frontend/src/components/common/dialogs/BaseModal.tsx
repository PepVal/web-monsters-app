import React from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface IBaseModalProps {
  title: string;
  description: string;
  children?: React.ReactNode;
  Footer?: React.ReactNode;
  Trigger: React.ReactElement;
  showCloseButton?: boolean;
}

const BaseModal = ({
  title,
  description,
  children,
  Footer,
  Trigger = <Button>Base</Button>,
  showCloseButton = true,
}: IBaseModalProps) => {
  return (
    <Dialog>
      <DialogTrigger render={Trigger} />
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
        {Footer}
      </DialogContent>
    </Dialog>
  );
};

export default BaseModal;
