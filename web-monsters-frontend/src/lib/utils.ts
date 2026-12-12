import { createCn } from 'cn/config';

const typeStyles = [
  'display-lg',
  'display-lg-mobile',
  'headline-lg',
  'headline-md',
  'title-md',
  'body-lg',
  'body-md',
  'body-sm',
  'label-lg',
  'label-md',
  'label-sm',
  'mono-md',
  'mono-sm',
] as const;

export const cn = createCn({
  extend: {
    classGroups: {
      typography: [{ text: [...typeStyles] }],
    },
  },
});
