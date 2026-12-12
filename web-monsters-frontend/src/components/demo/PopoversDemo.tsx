import BasePopover from '../common/dialogs/BasePopover';
import { Button } from '../ui/button';

const PopoversDemo = () => {
  return (
    <div>
      <h2 className="mb-2">Popovers</h2>
      <div className="grid grid-cols-3 gap-2">
        <BasePopover
          title="Title"
          description="Description text here."
          Trigger={<Button variant="secondary">Open popover</Button>}
        >
          <div className="grid gap-4">
            <div className="grid gap-2">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sequi
              nulla blanditiis magnam repellendus rerum libero necessitatibus
              maxime veniam ducimus debitis illum animi commodi, asperiores quam
              aspernatur laudantium unde eius vitae.
            </div>
          </div>
        </BasePopover>
        <BasePopover
          align="start"
          title="Aligned to start"
          classNameContent="w-40"
          Trigger={<Button variant="secondary">Start</Button>}
        >
          Aligned to start
        </BasePopover>
        <BasePopover
          align="center"
          title="Aligned to center"
          classNameContent="w-40"
          Trigger={<Button variant="secondary">Center</Button>}
        >
          Aligned to center
        </BasePopover>
        <BasePopover
          align="end"
          title="Aligned to end"
          classNameContent="w-40"
          Trigger={<Button variant="secondary">End</Button>}
        >
          Aligned to end
        </BasePopover>
      </div>
    </div>
  );
};

export default PopoversDemo;
