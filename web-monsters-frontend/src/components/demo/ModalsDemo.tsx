import BaseAlertDialog from '../common/dialogs/BaseAlertDialog';
import BaseModal from '../common/dialogs/BaseModal';
import { Button } from '../ui/button';
import { DialogClose, DialogFooter } from '../ui/dialog';

const ModalsDemo = () => {
  return (
    <div>
      <h2 className="mb-2">Modals</h2>
      <div className="grid grid-cols-4 gap-2">
        <BaseModal
          title="Are you absolutely sure?"
          Trigger={<Button>Base</Button>}
          description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
          Footer={
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button>Save changes</Button>
            </DialogFooter>
          }
        />

        <BaseModal
          title="No Close Button"
          Trigger={<Button variant="secondary">No Close Button</Button>}
          description="This dialog doesn't have a close button in the top-right corner."
          showCloseButton={false}
        />

        <BaseModal
          title="Sticky Footer"
          Trigger={<Button variant="outline">Sticky Footer</Button>}
          description="This dialog has a sticky footer that stays visible while the content scrolls."
          Footer={
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Close</Button>} />
            </DialogFooter>
          }
        >
          <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
            {Array.from({ length: 10 }).map((_, index) => (
              <p key={index} className="mb-4 leading-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            ))}
          </div>
        </BaseModal>

        <BaseModal
          title="Scrollable Content"
          Trigger={<Button variant="outline">Scrollable Content</Button>}
          description="This is a dialog with scrollable content."
        >
          <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
            {Array.from({ length: 10 }).map((_, index) => (
              <p key={index} className="mb-4 leading-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            ))}
          </div>
        </BaseModal>

        <BaseAlertDialog
          title="Are you absolutely sure?"
          Trigger={<Button>Show dialog</Button>}
          description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
        />

        <BaseAlertDialog
          title="Delete Chat?"
          Trigger={<Button variant="destructive">Delete Chat?</Button>}
          description={
            <>
              This will permanently delete this chat conversation. View{' '}
              <a href="#">Settings</a> delete any memories saved during this
              chat.
            </>
          }
          continueText="Delete"
          cancelText="Cancel"
          isDestructive
        />
      </div>
    </div>
  );
};

export default ModalsDemo;
