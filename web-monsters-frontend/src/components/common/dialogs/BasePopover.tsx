import { cn } from '@/lib/utils';
import React from 'react';

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover';

interface IBasePopoverProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  Trigger: React.ReactElement;
  align?: 'start' | 'center' | 'end';
  classNameContent?: string;
}

const BasePopover = ({
  title,
  description,
  children,
  Trigger,
  align = 'center',
  classNameContent,
}: IBasePopoverProps) => {
  return (
    <Popover>
      <PopoverTrigger render={Trigger} />
      <PopoverContent align={align} className={cn('w-80', classNameContent)}>
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{description}</PopoverDescription>
        </PopoverHeader>
        {children}
      </PopoverContent>
    </Popover>
  );
};

export default BasePopover;
