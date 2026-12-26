import type { Placement } from "@floating-ui/react-dom";
import type { Meta } from "@storybook/react-vite";
import { Button } from "../button";
import { DropdownMenu } from "./DropdownMenu";
import { DropdownMenuItem } from "./DropdownMenuItem";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
} satisfies Meta<typeof DropdownMenu>;
export default meta;

export const Basic = () => (
  <DropdownMenu trigger={<Button>Menu</Button>}>
    <DropdownMenuItem onClick={() => console.log("Undo")}>Your profile</DropdownMenuItem>
    <DropdownMenuItem disabled>Settings</DropdownMenuItem>
    <DropdownMenuItem>Customize</DropdownMenuItem>
    <DropdownMenuItem>Info</DropdownMenuItem>
    <DropdownMenuItem>Sign out</DropdownMenuItem>
  </DropdownMenu>
);

export const Advanced = ({ placement }: { placement?: Placement }) => (
  <DropdownMenu
    placement={placement}
    trigger={
      <Button variant="text" color="gray">
        Menu
      </Button>
    }
    className="min-w-64"
  >
    <div className="p-2 text-body-sm" aria-hidden="true">
      <div className="font-semibold">lhapaipai</div>
      <div className="text-gray-5">info@domain.com</div>
    </div>
    <DropdownMenuItem onClick={() => console.log("Undo")}>Your profile</DropdownMenuItem>
    <DropdownMenuItem disabled className="flex justify-between">
      <span>Settings</span>
      <i className="fe-settings" aria-hidden="true"></i>
    </DropdownMenuItem>
    <DropdownMenuItem>Customize</DropdownMenuItem>
    <DropdownMenuItem className="flex justify-between">
      <span>Info</span>
      <i className="fe-info" aria-hidden="true"></i>
    </DropdownMenuItem>
    <div className="my-2 h-0.5 bg-gray-1"></div>
    <DropdownMenuItem className="flex justify-between">
      <span>Sign out</span>
      <i className="fe-logout" aria-hidden="true"></i>
    </DropdownMenuItem>
  </DropdownMenu>
);

export const Context = () => (
  <header className="flex items-center gap-2 p-4">
    <div>Logo</div>
    <Advanced placement="bottom-start" />
    <div className="flex-1"></div>
    <Advanced placement="bottom-end" />
  </header>
);
